import { DOCUMENT, DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import type { IconName } from './icon/icon';
import {
  DARK_QUERY,
  THEME_STORAGE_KEY,
  isMotionReduced,
  mediaMatches,
  readStored,
  storePreference,
  watchMedia,
} from './motion';

export type ThemeMode = 'light' | 'dark';

const FALLBACK_DURATION_MS = 700;

/** Parte de `ViewTransition` que necesitamos; la API no está en todos los motores. */
interface ViewTransitionHandle {
  ready?: Promise<unknown>;
}

type ViewTransitionStarter = (update: () => void) => ViewTransitionHandle;

function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

/**
 * Devuelve el `document.startViewTransition` del navegador si existe, ya
 * enlazado a `document`. Detectarlo así evita depender del tipado de la librería
 * para una API que todavía no está en todos los motores.
 */
function viewTransitionStarter(document: Document): ViewTransitionStarter | null {
  const candidate = (document as { startViewTransition?: unknown }).startViewTransition;

  return typeof candidate === 'function'
    ? (candidate as ViewTransitionStarter).bind(document)
    : null;
}

/**
 * Tema inicial: primero lo que el script inline de `index.html` ya dejó en
 * `<html data-theme>`, luego la preferencia guardada y por último el sistema.
 */
function initialTheme(document: Document): ThemeMode {
  const applied = document.documentElement.getAttribute('data-theme');

  if (isThemeMode(applied)) {
    return applied;
  }

  const stored = readStored(document, THEME_STORAGE_KEY);

  if (isThemeMode(stored)) {
    return stored;
  }

  return mediaMatches(document, DARK_QUERY) ? 'dark' : 'light';
}

/**
 * Gestiona el tema claro/oscuro: lo aplica en `<html data-theme>`, lo recuerda
 * en `localStorage` y sigue la preferencia del sistema mientras el visitante no
 * haya elegido manualmente.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly mode = signal<ThemeMode>(initialTheme(this.document));
  private transitionTimeout?: ReturnType<typeof setTimeout>;

  /** Texto descriptivo del interruptor (se usa como `title`). */
  readonly toggleLabel = computed(() =>
    this.isDark() ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
  );

  readonly isDark = computed(() => this.mode() === 'dark');

  /** Icono que muestra el estado actual: sol si está oscuro, luna si está claro. */
  readonly icon = computed<IconName>(() => (this.isDark() ? 'sun' : 'moon'));

  constructor() {
    this.apply(this.mode());

    const stopWatching = watchMedia(this.document, DARK_QUERY, (dark) => {
      // Si el visitante ya eligió, el sistema no vuelve a decidir por él.
      if (readStored(this.document, THEME_STORAGE_KEY)) {
        return;
      }

      this.switchTo(dark ? 'dark' : 'light', false);
    });

    this.destroyRef.onDestroy(() => {
      stopWatching();
      this.stopCssTransition();
    });
  }

  /**
   * Alterna el tema.
   *
   * `origin` es el elemento desde el que nace la animación (el interruptor), de
   * modo que el círculo del nuevo tema se expande justo desde donde se pulsó.
   */
  toggle(origin?: Element | null): void {
    this.switchTo(this.isDark() ? 'light' : 'dark', true, origin);
  }

  /**
   * Cambia el tema animando la transición.
   *
   * Orden de preferencia:
   *  1. View Transitions: se revela la capa nueva con un círculo que crece desde
   *     el interruptor. Una sola animación en el compositor sobre una captura
   *     del documento, en vez de animar cada elemento del DOM.
   *  2. Respaldo: activar las transiciones CSS del tema solo durante el cambio.
   *  3. Si las animaciones están desactivadas (`data-motion="reduced"`), el
   *     cambio es instantáneo.
   */
  private switchTo(mode: ThemeMode, persist: boolean, origin?: Element | null): void {
    const commit = () => this.update(mode, persist);

    if (isMotionReduced(this.document)) {
      commit();
      return;
    }

    const startViewTransition = viewTransitionStarter(this.document);

    if (!startViewTransition) {
      this.withCssTransition(commit);
      return;
    }

    try {
      this.revealFrom(startViewTransition(commit), origin);
    } catch {
      commit();
    }
  }

  /** Anima el `clip-path` de la capa nueva: un círculo que crece desde `origin`. */
  private revealFrom(transition: ViewTransitionHandle | undefined, origin?: Element | null): void {
    const view = this.document.defaultView;
    const root = this.document.documentElement;
    const ready = transition?.ready;

    if (!view || typeof root.animate !== 'function' || typeof ready?.then !== 'function') {
      return;
    }

    const { x, y } = this.originPoint(origin, view);
    const radius = Math.hypot(Math.max(x, view.innerWidth - x), Math.max(y, view.innerHeight - y));
    const options = {
      duration: this.transitionDurationMs(),
      easing: 'ease-in-out',
      pseudoElement: '::view-transition-new(root)',
    } as KeyframeAnimationOptions;

    ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          options,
        );
      })
      .catch(() => undefined);
  }

  /** Centro del elemento que origina la animación; el viewport si no hay ninguno. */
  private originPoint(origin: Element | null | undefined, view: Window): { x: number; y: number } {
    const rect = origin?.getBoundingClientRect();

    if (rect && rect.width > 0) {
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    return { x: view.innerWidth / 2, y: view.innerHeight / 2 };
  }

  /**
   * Respaldo para navegadores sin View Transitions: añade la clase que activa
   * las transiciones de color y la retira cuando terminan.
   */
  private withCssTransition(commit: () => void): void {
    const root = this.document.documentElement;

    this.stopCssTransition();
    root.classList.add('theme-transition');
    commit();

    this.transitionTimeout = setTimeout(
      () => this.stopCssTransition(),
      this.transitionDurationMs() + 120,
    );
  }

  private stopCssTransition(): void {
    if (this.transitionTimeout !== undefined) {
      clearTimeout(this.transitionTimeout);
      this.transitionTimeout = undefined;
    }

    this.document.documentElement.classList.remove('theme-transition');
  }

  /** Lee `--theme-duration` para retirar la clase temporal en el momento justo. */
  private transitionDurationMs(): number {
    const view = this.document.defaultView;

    if (!view || typeof view.getComputedStyle !== 'function') {
      return FALLBACK_DURATION_MS;
    }

    const raw = view
      .getComputedStyle(this.document.documentElement)
      .getPropertyValue('--theme-duration')
      .trim();
    const value = Number.parseFloat(raw);

    if (!Number.isFinite(value) || value <= 0) {
      return FALLBACK_DURATION_MS;
    }

    return raw.endsWith('ms') ? value : value * 1000;
  }

  private update(mode: ThemeMode, persist: boolean): void {
    this.mode.set(mode);
    this.apply(mode);

    if (persist) {
      storePreference(this.document, THEME_STORAGE_KEY, mode);
    }
  }

  private apply(mode: ThemeMode): void {
    this.document.documentElement.setAttribute('data-theme', mode);
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', mode === 'dark' ? '#0e0f11' : '#ffffff');
  }
}
