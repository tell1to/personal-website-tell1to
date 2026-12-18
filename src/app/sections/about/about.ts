import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { CountUp } from '../../shared/count-up';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';
import { RevealGroup } from '../../shared/reveal-group';

/** Toma las primeras letras del nombre para el monograma por defecto. */
function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

/** Biografía, ficha rápida y foto (o monograma si no hay imagen). */
@Component({
  selector: 'app-about',
  imports: [CountUp, Icon, Reveal, RevealGroup],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly profile = PORTFOLIO.profile;
  protected readonly copy = PORTFOLIO.copy.about;
  protected readonly initials = initialsOf(PORTFOLIO.profile.name);
}
