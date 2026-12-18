import {
  Directive,
  ElementRef,
  inject,
  input,
  type AfterViewInit,
  type OnDestroy,
} from '@angular/core';
import { onEnterViewport, toRevealDirection, type RevealDirection } from './motion';

/**
 * Revela los hijos directos de un contenedor uno tras otro (efecto escalonado)
 * usando un único observer para todo el grupo, en lugar de uno por hijo.
 *
 * Uso:
 *   <ul appRevealGroup>...</ul>
 *   <ol appRevealGroup="left">...</ol>            <!-- dirección de los hijos -->
 *   <div appRevealGroup revealStep="120">...</div>
 *
 * Los hijos deben existir en el primer render (listas estáticas); si se crean
 * más adelante no reciben la animación.
 */
@Directive({
  selector: '[appRevealGroup]',
  host: { class: 'reveal-group' },
})
export class RevealGroup implements AfterViewInit, OnDestroy {
  /** Dirección desde la que entran los hijos. */
  readonly appRevealGroup = input<RevealDirection | ''>('');

  /** Milisegundos de separación entre un hijo y el siguiente. */
  readonly revealStep = input(90);

  /** Índice máximo a partir del cual el retraso deja de crecer. */
  readonly revealMaxIndex = input(8);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private cleanup?: () => void;

  ngAfterViewInit(): void {
    const host = this.element.nativeElement;
    const direction = toRevealDirection(this.appRevealGroup());
    const step = Number(this.revealStep()) || 0;
    const maxIndex = Math.max(0, Number(this.revealMaxIndex()) || 0);

    for (const [index, child] of Array.from(host.children).entries()) {
      if (!(child instanceof HTMLElement)) {
        continue;
      }

      child.classList.add('reveal');
      child.dataset['reveal'] = direction;
      child.style.setProperty('--reveal-index', String(Math.min(index, maxIndex)));

      if (step > 0) {
        child.style.setProperty('--reveal-step', `${step}ms`);
      }
    }

    this.cleanup = onEnterViewport(host, () => host.classList.add('is-visible'));
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
