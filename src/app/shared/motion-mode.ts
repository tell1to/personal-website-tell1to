import { DOCUMENT, DestroyRef, Injectable, inject } from '@angular/core';
import { MOTION_ATTRIBUTE, REDUCED_MOTION_QUERY, isMotionReduced, watchMedia } from './motion';

/**
 * Mantiene `<html data-motion>` en sintonía con la preferencia de movimiento del
 * sistema operativo: no hay interruptor manual en la página.
 *
 * El CSS no lee esta clase de Angular: lee el atributo, que es el único
 * contrato entre el servicio y los estilos (y así funciona incluso antes de que
 * Angular arranque, gracias al script inline de `index.html`).
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.apply(isMotionReduced(this.document));

    const stopWatching = watchMedia(this.document, REDUCED_MOTION_QUERY, (reduced) =>
      this.apply(reduced),
    );

    this.destroyRef.onDestroy(stopWatching);
  }

  private apply(reduced: boolean): void {
    this.document.documentElement.setAttribute(MOTION_ATTRIBUTE, reduced ? 'reduced' : 'full');
  }
}
