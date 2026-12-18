import {
  DOCUMENT,
  Directive,
  ElementRef,
  inject,
  input,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { isMotionReduced, onEnterViewport } from './motion';

const NUMBER_FORMAT = new Intl.NumberFormat('es-CO');

function format(value: number, suffix: string): string {
  return `${NUMBER_FORMAT.format(value)}${suffix}`;
}

/**
 * Anima un número desde 0 hasta su valor final cuando entra en pantalla.
 *
 * Uso:
 *   <span [appCountUp]="24" countSuffix="+"></span>
 *
 * Escribe directamente en `textContent` (en vez de un signal por frame) para no
 * disparar detección de cambios ~60 veces por animación. El elemento debe estar
 * vacío en el template y acompañarse de un texto equivalente para lectores de
 * pantalla, que no se ve afectado porque el número es `aria-hidden`.
 *
 * Con las animaciones desactivadas (`data-motion="reduced"`) muestra el valor
 * final de inmediato.
 */
@Directive({
  selector: '[appCountUp]',
})
export class CountUp implements OnInit, OnDestroy {
  /** Valor final del contador. */
  readonly appCountUp = input.required<number>();

  /** Texto que acompaña al número, por ejemplo `+` o `%`. */
  readonly countSuffix = input('');

  /** Duración de la animación en milisegundos. */
  readonly countDuration = input(1400);

  private readonly document = inject(DOCUMENT);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private cleanup?: () => void;
  private frame?: number;

  ngOnInit(): void {
    const node = this.element.nativeElement;
    const target = Number(this.appCountUp()) || 0;

    if (isMotionReduced(this.document)) {
      node.textContent = format(target, this.countSuffix());
      return;
    }

    node.textContent = format(0, this.countSuffix());
    this.cleanup = onEnterViewport(node, () => this.play());
  }

  ngOnDestroy(): void {
    this.cleanup?.();
    this.stop();
  }

  private play(): void {
    const view = this.document.defaultView;
    const node = this.element.nativeElement;
    const target = Number(this.appCountUp()) || 0;
    const suffix = this.countSuffix();
    const duration = Math.max(1, Number(this.countDuration()) || 0);

    if (!view || typeof view.requestAnimationFrame !== 'function') {
      node.textContent = format(target, suffix);
      return;
    }

    let startedAt: number | undefined;

    const tick = (now: number) => {
      startedAt ??= now;

      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      node.textContent = format(Math.round(target * eased), suffix);

      if (progress < 1) {
        this.frame = view.requestAnimationFrame(tick);
      }
    };

    this.frame = view.requestAnimationFrame(tick);
  }

  private stop(): void {
    if (this.frame === undefined) {
      return;
    }

    this.document.defaultView?.cancelAnimationFrame(this.frame);
    this.frame = undefined;
  }
}
