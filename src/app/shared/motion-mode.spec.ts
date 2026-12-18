import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { MotionService } from './motion-mode';

/**
 * Hace que el sistema reporte la preferencia indicada y devuelve una función
 * para simular un cambio de preferencia mientras la página está abierta.
 */
function stubSystemMotion(matches: boolean): (value: boolean) => void {
  let listener: ((event: { matches: boolean }) => void) | undefined;

  vi.stubGlobal('matchMedia', (query: string) => ({
    media: query,
    matches: matches && query.includes('reduced-motion'),
    addEventListener: (_type: string, handler: (event: { matches: boolean }) => void) => {
      listener = handler;
    },
    removeEventListener: () => undefined,
  }));

  return (value: boolean) => listener?.({ matches: value });
}

describe('MotionService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-motion');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
    document.documentElement.removeAttribute('data-motion');
  });

  it('should keep the animations on when the system has no preference', () => {
    TestBed.inject(MotionService);

    expect(document.documentElement.getAttribute('data-motion')).toBe('full');
  });

  it('should follow the system preference on creation', () => {
    stubSystemMotion(true);

    TestBed.inject(MotionService);

    expect(document.documentElement.getAttribute('data-motion')).toBe('reduced');
  });

  it('should follow the system preference while the page is open', () => {
    const emitChange = stubSystemMotion(false);

    TestBed.inject(MotionService);

    emitChange(true);
    expect(document.documentElement.getAttribute('data-motion')).toBe('reduced');

    emitChange(false);
    expect(document.documentElement.getAttribute('data-motion')).toBe('full');
  });

  it('should ignore the motion key that the old switch used to store', () => {
    // `portafolio:motion` ya no se lee: una elección antigua no puede
    // contradecir al sistema.
    localStorage.setItem('portafolio:motion', 'reduced');

    TestBed.inject(MotionService);

    expect(document.documentElement.getAttribute('data-motion')).toBe('full');
  });
});
