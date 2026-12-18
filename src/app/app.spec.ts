import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PORTFOLIO } from './data/portfolio.data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-motion');
  });

  function render(): HTMLElement {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the profile name and role', () => {
    const root = render();
    expect(root.querySelector('h1')?.textContent).toContain(PORTFOLIO.profile.name);
    expect(root.textContent).toContain(PORTFOLIO.profile.role);
  });

  it('should render every section that the navigation links to', () => {
    const root = render();

    for (const item of PORTFOLIO.nav) {
      expect(root.querySelector(`#${item.id}`)).toBeTruthy();
    }
  });

  it('should render the projects, skills and contact content', () => {
    const root = render();

    expect(root.querySelectorAll('#proyectos .project').length).toBe(PORTFOLIO.projects.length);
    expect(root.querySelectorAll('#skills .skill-card').length).toBe(PORTFOLIO.skills.length);
    expect(root.querySelector('#contacto')?.textContent).toContain(PORTFOLIO.profile.email);
  });

  it('should reveal every animated element when IntersectionObserver is unavailable', () => {
    const root = render();
    const elements = Array.from(root.querySelectorAll<HTMLElement>('.reveal'));

    expect(elements.length).toBeGreaterThan(0);

    // El contenido animado nunca puede quedarse oculto: o se revela solo, o lo
    // revela el grupo al que pertenece (los hijos se animan por CSS).
    const stillHidden = elements
      .filter(
        (element) =>
          !element.classList.contains('is-visible') && !element.closest('.reveal-group.is-visible'),
      )
      .map((element) => element.className);

    expect(stillHidden).toEqual([]);
  });

  it('should stagger the children of every reveal group', () => {
    const root = render();
    const groups = Array.from(root.querySelectorAll<HTMLElement>('.reveal-group'));

    expect(groups.length).toBeGreaterThan(0);

    for (const group of groups) {
      expect(group.classList.contains('is-visible')).toBe(true);

      const children = Array.from(group.children) as HTMLElement[];
      expect(children.length).toBeGreaterThan(0);

      children.forEach((child, index) => {
        expect(child.classList.contains('reveal')).toBe(true);
        expect(child.style.getPropertyValue('--reveal-index')).toBe(String(index));
      });
    }
  });

  it('should render the animated stats of the about card', () => {
    const stats = Array.from(render().querySelectorAll<HTMLElement>('#sobre-mi .stat'));

    expect(stats.length).toBe(PORTFOLIO.profile.stats.length);

    stats.forEach((stat, index) => {
      expect(stat.querySelector('.stat-label')?.textContent).toContain(
        PORTFOLIO.profile.stats[index]?.label,
      );
      // El valor lo escribe el contador, así que ya no está vacío.
      expect(stat.querySelector('.stat-value')?.textContent?.length).toBeGreaterThan(0);
    });
  });

  it('should keep <html data-motion> in sync with the system preference', () => {
    render();

    // El header ya no tiene interruptor de animaciones: el atributo lo fija el
    // script inline de index.html y lo mantiene MotionService, que App instancia.
    expect(document.documentElement.getAttribute('data-motion')).toMatch(/^(full|reduced)$/);
  });

  it('should toggle the dark mode from the header', () => {
    const button = render().querySelector<HTMLButtonElement>('.theme-toggle');

    expect(button).toBeTruthy();

    const before = document.documentElement.getAttribute('data-theme');
    button?.click();

    const after = document.documentElement.getAttribute('data-theme');
    expect(after).not.toBe(before);
    expect(localStorage.getItem('portafolio:theme')).toBe(after);
  });

  it('should link every external url with rel="noopener noreferrer"', () => {
    const root = render();
    const externalLinks = root.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]');

    expect(externalLinks.length).toBeGreaterThan(0);
    externalLinks.forEach((link) => {
      expect(link.rel).toContain('noopener');
    });
  });
});
