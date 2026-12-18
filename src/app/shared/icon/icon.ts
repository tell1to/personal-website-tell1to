import { Component, input } from '@angular/core';

export type IconName =
  | 'github'
  | 'linkedin'
  | 'x'
  | 'globe'
  | 'mail'
  | 'phone'
  | 'mapPin'
  | 'external'
  | 'arrowDown'
  | 'arrowRight'
  | 'download'
  | 'menu'
  | 'close'
  | 'sun'
  | 'moon'
  | 'check'
  | 'code'
  | 'server'
  | 'database'
  | 'sparkles'
  | 'briefcase'
  | 'graduation';

/**
 * Icono SVG inline. Sin dependencias externas: los trazos viven en el
 * template y heredan el color del texto (`currentColor`).
 */
@Component({
  selector: 'app-icon',
  template: `
    @switch (name()) {
      @case ('github') {
        <svg class="is-brand" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.35 4.7-4.58 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
          />
        </svg>
      }
      @case ('linkedin') {
        <svg class="is-brand" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
          />
        </svg>
      }
      @case ('x') {
        <svg class="is-brand" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M17.53 3h3.11l-6.8 7.77L21.8 21h-6.12l-4.8-6.27L5.4 21H2.28l7.27-8.31L2.2 3h6.28l4.34 5.73L17.53 3Zm-1.09 16.15h1.72L7.63 4.75H5.79l10.65 14.4Z"
          />
        </svg>
      }
      @case ('globe') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path
            d="M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.6-3.6-9S9.6 5.6 12 3Z"
          />
        </svg>
      }
      @case ('mail') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 7.5 8.5 6 8.5-6" />
        </svg>
      }
      @case ('phone') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6.6 3.5h2.2l1.4 3.6-1.8 1.3a11.5 11.5 0 0 0 5.7 5.7l1.3-1.8 3.6 1.4v2.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
          />
        </svg>
      }
      @case ('mapPin') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.6" />
        </svg>
      }
      @case ('external') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 4h6v6" />
          <path d="M20 4 11 13" />
          <path
            d="M18 14.5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H10"
          />
        </svg>
      }
      @case ('arrowDown') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      }
      @case ('arrowRight') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 12h15" />
          <path d="m13 5.5 6.5 6.5-6.5 6.5" />
        </svg>
      }
      @case ('download') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v12" />
          <path d="m7 11 5 5 5-5" />
          <path d="M4.5 19.5h15" />
        </svg>
      }
      @case ('menu') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7.5h16" />
          <path d="M4 12h16" />
          <path d="M4 16.5h16" />
        </svg>
      }
      @case ('close') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 6 12 12" />
          <path d="m18 6-12 12" />
        </svg>
      }
      @case ('sun') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m4.93 19.07 1.41-1.41" />
          <path d="m17.66 6.34 1.41-1.41" />
        </svg>
      }
      @case ('moon') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 14.4A8.5 8.5 0 0 1 9.6 3.5a8.5 8.5 0 1 0 10.9 10.9Z" />
        </svg>
      }
      @case ('check') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m4.5 12.5 5 5 10-11" />
        </svg>
      }
      @case ('code') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 18-6-6 6-6" />
          <path d="m15 6 6 6-6 6" />
        </svg>
      }
      @case ('server') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="7" rx="2" />
          <rect x="2.5" y="13.5" width="19" height="7" rx="2" />
          <path d="M6.5 7h.01" />
          <path d="M6.5 17h.01" />
        </svg>
      }
      @case ('database') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      }
      @case ('sparkles') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 3.5 12.7 8l4.5 1.7-4.5 1.7L11 15.9 9.3 11.4 4.8 9.7 9.3 8 11 3.5Z" />
          <path d="M18 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </svg>
      }
      @case ('briefcase') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="7" width="19" height="14" rx="2" />
          <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
        </svg>
      }
      @case ('graduation') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 2 8l10 5 10-5-10-5Z" />
          <path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
        </svg>
      }
    }
  `,
  host: {
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }

    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.75;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    svg.is-brand {
      fill: currentColor;
      stroke: none;
    }
  `,
})
export class Icon {
  /** Nombre del icono a renderizar. */
  readonly name = input.required<IconName>();
  /** Tamaño en píxeles (ancho y alto). */
  readonly size = input(20);
}
