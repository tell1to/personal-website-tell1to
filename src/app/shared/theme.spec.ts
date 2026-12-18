import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ThemeService } from './theme';

const STORAGE_KEY = 'portafolio:theme';
const TRANSITION_CLASS = 'theme-transition';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-motion');
    document.documentElement.classList.remove(TRANSITION_CLASS);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-motion');
    document.documentElement.classList.remove(TRANSITION_CLASS);
  });

  it('should apply the stored preference on creation', () => {
    localStorage.setItem(STORAGE_KEY, 'dark');

    const service = TestBed.inject(ThemeService);

    expect(service.isDark()).toBe(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('should give priority to the theme already applied in <html>', () => {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem(STORAGE_KEY, 'dark');

    expect(TestBed.inject(ThemeService).isDark()).toBe(false);
  });

  it('should toggle the theme, apply it and remember it', () => {
    const service = TestBed.inject(ThemeService);
    const wasDark = service.isDark();
    const expected = wasDark ? 'light' : 'dark';

    service.toggle();

    expect(service.isDark()).toBe(!wasDark);
    expect(document.documentElement.getAttribute('data-theme')).toBe(expected);
    expect(localStorage.getItem(STORAGE_KEY)).toBe(expected);
  });

  it('should expose the icon and label for the current mode', () => {
    localStorage.setItem(STORAGE_KEY, 'dark');
    const service = TestBed.inject(ThemeService);

    expect(service.icon()).toBe('sun');
    expect(service.toggleLabel()).toContain('claro');

    service.toggle();

    expect(service.icon()).toBe('moon');
    expect(service.toggleLabel()).toContain('oscuro');
  });

  it('should animate the switch with a temporary transition class', () => {
    vi.useFakeTimers();
    const service = TestBed.inject(ThemeService);

    service.toggle();
    expect(document.documentElement.classList.contains(TRANSITION_CLASS)).toBe(true);

    // La clase debe retirarse sola: fuera del cambio no quedan transiciones.
    vi.runAllTimers();
    expect(document.documentElement.classList.contains(TRANSITION_CLASS)).toBe(false);
  });

  it('should accept the element that originates the animation', () => {
    const button = document.createElement('button');
    document.body.append(button);

    try {
      const service = TestBed.inject(ThemeService);
      const before = service.isDark();

      // Sin View Transitions (jsdom) cae al respaldo, pero el origen no debe
      // romper el cambio de tema.
      service.toggle(button);

      expect(service.isDark()).toBe(!before);
      expect(document.documentElement.classList.contains(TRANSITION_CLASS)).toBe(true);
    } finally {
      button.remove();
    }
  });

  it('should not animate when the animations are disabled', () => {
    document.documentElement.setAttribute('data-motion', 'reduced');

    const service = TestBed.inject(ThemeService);
    const before = service.isDark();

    service.toggle();

    expect(service.isDark()).toBe(!before);
    expect(document.documentElement.classList.contains(TRANSITION_CLASS)).toBe(false);
  });

  it('should keep the theme-color meta tag in sync', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.append(meta);

    try {
      TestBed.inject(ThemeService).toggle();
      const expected = document.documentElement.getAttribute('data-theme') === 'dark';
      expect(meta.getAttribute('content')).toBe(expected ? '#0e0f11' : '#ffffff');
    } finally {
      meta.remove();
    }
  });
});
