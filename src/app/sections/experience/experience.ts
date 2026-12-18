import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon/icon';
import { RevealGroup } from '../../shared/reveal-group';

/** Trayectoria laboral y formación académica en dos columnas. */
@Component({
  selector: 'app-experience',
  imports: [Icon, RevealGroup],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly copy = PORTFOLIO.copy.experience;
  protected readonly experience = PORTFOLIO.experience;
  protected readonly education = PORTFOLIO.education;
}
