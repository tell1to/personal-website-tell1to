import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

/** Primera pantalla: nombre, rol, frase de presentación y llamadas a la acción. */
@Component({
  selector: 'app-hero',
  imports: [Icon, Reveal],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly profile = PORTFOLIO.profile;
  protected readonly socials = PORTFOLIO.socials;
}
