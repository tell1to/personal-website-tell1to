import { isMotionReduced, onEnterViewport, toRevealDirection } from './motion';

describe('toRevealDirection', () => {
  it('should accept every valid direction', () => {
    for (const direction of ['up', 'down', 'left', 'right', 'zoom'] as const) {
      expect(toRevealDirection(direction)).toBe(direction);
    }
  });

  it('should fall back to "up" for empty or unknown values', () => {
    // Un atributo sin valor llega como cadena vacía.
    expect(toRevealDirection('')).toBe('up');
    expect(toRevealDirection(undefined)).toBe('up');
    expect(toRevealDirection('diagonal')).toBe('up');
  });
});

describe('isMotionReduced', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-motion');
  });

  it('should be true when the attribute disables animations', () => {
    document.documentElement.setAttribute('data-motion', 'reduced');

    expect(isMotionReduced(document)).toBe(true);
  });

  it('should let the attribute override the system preference', () => {
    // El atributo es el contrato con el CSS y ya refleja al sistema; se lee
    // primero para no consultar la media query en cada elemento animado.
    document.documentElement.setAttribute('data-motion', 'full');

    expect(isMotionReduced(document)).toBe(false);
  });

  it('should fall back to the system preference without the attribute', () => {
    // `jsdom` no implementa matchMedia, así que el respaldo es "sin reducción".
    expect(isMotionReduced(document)).toBe(false);
  });
});

describe('onEnterViewport', () => {
  it('should run the callback immediately when IntersectionObserver is unavailable', () => {
    // `jsdom` no implementa IntersectionObserver, así que este test cubre
    // justamente el respaldo: el contenido nunca debe quedarse oculto.
    const element = document.createElement('div');
    let calls = 0;

    const cleanup = onEnterViewport(element, () => (calls += 1));

    expect(calls).toBe(1);
    expect(typeof cleanup).toBe('function');
  });
});
