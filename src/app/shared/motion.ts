/**
 * Utilidades de animación y de preferencias compartidas por `Reveal`,
 * `RevealGroup`, `CountUp`, `MotionService` y `ThemeService`.
 */

/** Dirección desde la que entra un elemento animado. */
export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'zoom';

/** Nombre del atributo en <html> que decide si hay animaciones. */
export const MOTION_ATTRIBUTE = 'data-motion';

export const THEME_STORAGE_KEY = 'portafolio:theme';
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const DARK_QUERY = '(prefers-color-scheme: dark)';

const DIRECTIONS: readonly string[] = ['up', 'down', 'left', 'right', 'zoom'];

/** Normaliza un valor recibido desde el template a una dirección válida. */
export function toRevealDirection(value: unknown): RevealDirection {
  return typeof value === 'string' && DIRECTIONS.includes(value)
    ? (value as RevealDirection)
    : 'up';
}

/** Lee un valor de `localStorage` sin romperse si está bloqueado. */
export function readStored(document: Document, key: string): string | null {
  try {
    return document.defaultView?.localStorage.getItem(key) ?? null;
  } catch {
    // localStorage puede estar bloqueado (modo incógnito, cookies desactivadas).
    return null;
  }
}

/** Guarda una preferencia; si no se puede, la sesión sigue funcionando. */
export function storePreference(document: Document, key: string, value: string): void {
  try {
    document.defaultView?.localStorage.setItem(key, value);
  } catch {
    // Sin persistencia: la preferencia dura lo que dure la pestaña.
  }
}

/** ¿Coincide la media query? Nunca lanza. */
export function mediaMatches(document: Document, query: string): boolean {
  const view = document.defaultView;

  if (!view || typeof view.matchMedia !== 'function') {
    return false;
  }

  try {
    return view.matchMedia(query).matches;
  } catch {
    return false;
  }
}

/** Observa los cambios de una media query y devuelve la función de limpieza. */
export function watchMedia(
  document: Document,
  query: string,
  onChange: (matches: boolean) => void,
): () => void {
  const view = document.defaultView;

  if (!view || typeof view.matchMedia !== 'function') {
    return () => undefined;
  }

  let media: MediaQueryList;

  try {
    media = view.matchMedia(query);
  } catch {
    return () => undefined;
  }

  const handler = (event: MediaQueryListEvent) => onChange(event.matches);

  try {
    media.addEventListener('change', handler);
  } catch {
    return () => undefined;
  }

  return () => media.removeEventListener('change', handler);
}

/**
 * ¿Están desactivadas las animaciones?
 *
 * Se lee primero el atributo `data-motion`, que el script inline de `index.html`
 * y `MotionService` mantienen según el sistema; sin atributo se consulta
 * `prefers-reduced-motion` directamente.
 */
export function isMotionReduced(document: Document): boolean {
  const applied = document.documentElement.getAttribute(MOTION_ATTRIBUTE);

  if (applied === 'reduced') {
    return true;
  }

  if (applied === 'full') {
    return false;
  }

  return mediaMatches(document, REDUCED_MOTION_QUERY);
}

/**
 * Ejecuta `onEnter` la primera vez que el elemento entra al viewport y devuelve
 * la función de limpieza.
 *
 * El margen inferior negativo retrasa el disparo hasta que el elemento está
 * claramente dentro de la pantalla: cuanto antes dispare, menos se ve la
 * animación.
 *
 * Si el navegador no soporta `IntersectionObserver`, `onEnter` se ejecuta de
 * inmediato: el contenido nunca debe quedarse oculto.
 */
export function onEnterViewport(element: Element, onEnter: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    onEnter();
    return () => undefined;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }

      observer.disconnect();
      onEnter();
    },
    { rootMargin: '0px 0px -15% 0px' },
  );

  observer.observe(element);
  return () => observer.disconnect();
}
