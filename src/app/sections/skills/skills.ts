import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon/icon';
import { RevealGroup } from '../../shared/reveal-group';

/** Tecnologías agrupadas por área. */
@Component({
  selector: 'app-skills',
  imports: [Icon, RevealGroup],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly copy = PORTFOLIO.copy.skills;
  protected readonly groups = PORTFOLIO.skills;
}
