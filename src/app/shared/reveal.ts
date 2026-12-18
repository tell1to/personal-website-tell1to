import { Directive, ElementRef, inject, input, type OnDestroy, type OnInit } from '@angular/core';
import { onEnterViewport, toRevealDirection, type RevealDirection } from './motion';

/**
 * Revela el elemento (fade + desplazamiento) la primera vez que entra en el
 * viewport.
 *
 * Uso:
 *   <section appReveal>...</section>
 *   <div [appReveal]="120">...</div>                  <!-- retraso en ms -->
 *   <div appReveal appRevealFrom="left">...</div>      <!-- desde dónde entra -->
 *
 * Para listas y grillas usa `RevealGroup`, que escalona los hijos.
 */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class Reveal implements OnInit, OnDestroy {
  /** Retraso de la animación en milisegundos. Sin valor, el retraso es 0. */
  readonly appReveal = input<number | string>(0);

  /** Dirección desde la que entra el elemento. */
  readonly appRevealFrom = input<RevealDirection | ''>('');

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private cleanup?: () => void;

  ngOnInit(): void {
    const node = this.element.nativeElement;
    const delay = Number(this.appReveal()) || 0;

    node.dataset['reveal'] = toRevealDirection(this.appRevealFrom());

    if (delay > 0) {
      node.style.transitionDelay = `${delay}ms`;
    }

    this.cleanup = onEnterViewport(node, () => node.classList.add('is-visible'));
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
