import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Header } from './header';

const DESKTOP_QUERY = '(min-width: 861px)';

type MediaListener = (event: { matches: boolean }) => void;

const listeners = new Map<string, Set<MediaListener>>();

/**
 * Sustituye `matchMedia` por un stub que registra sus listeners, para poder
 * simular que el viewport cruza el breakpoint mientras el menú está abierto.
 */
function stubMatchMedia(): (query: string, matches: boolean) => void {
  vi.stubGlobal('matchMedia', (query: string) => ({
    media: query,
    matches: false,
    addEventListener: (_type: string, handler: MediaListener) => {
      const handlers = listeners.get(query) ?? new Set<MediaListener>();
      handlers.add(handler);
      listeners.set(query, handlers);
    },
    removeEventListener: (_type: string, handler: MediaListener) => {
      listeners.get(query)?.delete(handler);
    },
  }));

  return (query, matches) => listeners.get(query)?.forEach((handler) => handler({ matches }));
}

describe('Header', () => {
  let emitMedia: (query: string, matches: boolean) => void;
  let main: HTMLElement;
  let footer: HTMLElement;

  beforeEach(async () => {
    listeners.clear();
    localStorage.clear();
    document.documentElement.classList.remove('no-scroll');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-motion');

    // El servicio marca como `inert` el contenido que queda tras el panel.
    main = document.createElement('main');
    main.id = 'contenido';
    footer = document.createElement('app-footer');
    document.body.append(main, footer);

    emitMedia = stubMatchMedia();

    await TestBed.configureTestingModule({ imports: [Header] }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    main.remove();
    footer.remove();
    localStorage.clear();
    document.documentElement.classList.remove('no-scroll');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-motion');
  });

  function render() {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    return fixture;
  }

  function host(fixture: ReturnType<typeof render>): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  function menuToggle(fixture: ReturnType<typeof render>): HTMLButtonElement {
    const button = host(fixture).querySelector<HTMLButtonElement>('.menu-toggle');
    expect(button).toBeTruthy();
    return button as HTMLButtonElement;
  }

  it('should make the page inert and move the focus into the panel', () => {
    const fixture = render();
    const toggle = menuToggle(fixture);

    toggle.click();
    fixture.detectChanges();

    expect(document.documentElement.classList.contains('no-scroll')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(main.hasAttribute('inert')).toBe(true);
    expect(footer.hasAttribute('inert')).toBe(true);
    expect(document.activeElement).toBe(host(fixture).querySelector('#nav-principal a'));

    fixture.destroy();
  });

  it('should close with Escape, free the page and return the focus to the toggle', () => {
    const fixture = render();
    const toggle = menuToggle(fixture);

    toggle.click();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(toggle);
    expect(main.hasAttribute('inert')).toBe(false);
    expect(document.documentElement.classList.contains('no-scroll')).toBe(false);

    fixture.destroy();
  });

  it('should close the menu when the viewport crosses to desktop', () => {
    const fixture = render();
    const toggle = menuToggle(fixture);

    toggle.click();
    fixture.detectChanges();
    expect(main.hasAttribute('inert')).toBe(true);

    emitMedia(DESKTOP_QUERY, true);
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.documentElement.classList.contains('no-scroll')).toBe(false);
    expect(main.hasAttribute('inert')).toBe(false);

    fixture.destroy();
  });
});
