import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import type { ElementRef } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon/icon';
import { watchMedia } from '../../shared/motion';
import { ThemeService } from '../../shared/theme';

/** El CSS corta el menú móvil en 860 px, así que escritorio empieza en 861. */
const DESKTOP_QUERY = '(min-width: 861px)';

/**
 * Barra de navegación fija: cambia de estilo al hacer scroll, resalta la
 * sección visible y despliega un menú en pantallas pequeñas.
 */
@Component({
  selector: 'app-header',
  imports: [Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly cleanups: (() => void)[] = [];

  protected readonly theme = inject(ThemeService);

  /** Botón que abre el menú: recibe el foco de vuelta al cerrarlo. */
  private readonly menuToggle = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');

  protected readonly profile = PORTFOLIO.profile;
  protected readonly navItems = PORTFOLIO.nav;
  protected readonly activeId = signal(PORTFOLIO.nav[0]?.id ?? '');
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  constructor() {
    afterNextRender(() => this.observe());
    this.destroyRef.onDestroy(() => {
      this.cleanups.forEach((cleanup) => cleanup());
      // Al destruir no se devuelve el foco: el botón puede estar desapareciendo.
      this.setMenuOpen(false, false);
    });
  }

  protected toggleMenu(): void {
    this.setMenuOpen(!this.menuOpen());
  }

  /** El tema se expande en círculo desde el propio interruptor. */
  protected onThemeToggle(event: MouseEvent): void {
    const origin = event.currentTarget;
    this.theme.toggle(origin instanceof Element ? origin : null);
  }

  /** Cierra el menú móvil al navegar, para no dejar el panel abierto. */
  protected onNavigate(): void {
    this.setMenuOpen(false);
  }

  private setMenuOpen(open: boolean, restoreFocus = true): void {
    const wasOpen = this.menuOpen();

    this.menuOpen.set(open);
    this.document.documentElement.classList.toggle('no-scroll', open);
    this.setBackgroundInert(open);

    if (open) {
      // El panel se acaba de hacer visible: el foco entra cuando el DOM ya
      // refleja el cambio (un elemento con `visibility: hidden` no enfoca).
      afterNextRender(() => this.focusFirstLink(), { injector: this.injector });
      return;
    }

    // El panel se oculta: sin esto, el foco del enlace se perdería en el body.
    if (wasOpen && restoreFocus) {
      this.menuToggle()?.nativeElement.focus();
    }
  }

  /**
   * Con el menú abierto, el resto de la página queda `inert`: el teclado y los
   * lectores de pantalla no pueden salir del panel, sin atrapar el foco a mano.
   */
  private setBackgroundInert(inert: boolean): void {
    const background = [
      this.document.getElementById('contenido'),
      this.document.querySelector('app-footer'),
    ];

    for (const node of background) {
      node?.toggleAttribute('inert', inert);
    }
  }

  private focusFirstLink(): void {
    this.document.querySelector<HTMLAnchorElement>('#nav-principal a')?.focus();
  }

  private observe(): void {
    this.observeScroll();
    this.observeActiveSection();
    this.observeViewport();

    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        this.setMenuOpen(false);
      }
    };
    this.document.addEventListener('keydown', onKeydown);
    this.cleanups.push(() => this.document.removeEventListener('keydown', onKeydown));
  }

  /**
   * Si la ventana pasa a escritorio con el menú abierto, el panel desaparece por
   * CSS pero `<html>` conservaría `no-scroll` y la página quedaría bloqueada.
   */
  private observeViewport(): void {
    const stopWatching = watchMedia(this.document, DESKTOP_QUERY, (desktop) => {
      if (desktop && this.menuOpen()) {
        this.setMenuOpen(false, false);
      }
    });

    this.cleanups.push(stopWatching);
  }

  private observeScroll(): void {
    const view = this.document.defaultView;

    if (!view) {
      return;
    }

    const onScroll = () => this.scrolled.set(view.scrollY > 8);
    onScroll();

    view.addEventListener('scroll', onScroll, { passive: true });
    this.cleanups.push(() => view.removeEventListener('scroll', onScroll));
  }

  /** Marca el enlace activo según la sección que cruza el centro del viewport. */
  private observeActiveSection(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sections = this.navItems
      .map((item) => this.document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          this.activeId.set(visible.target.id);
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    this.cleanups.push(() => observer.disconnect());
  }
}
