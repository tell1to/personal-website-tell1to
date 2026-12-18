import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon/icon';
import { RevealGroup } from '../../shared/reveal-group';

/** Grilla de proyectos; el marcado como `highlight` ocupa el doble de ancho. */
@Component({
  selector: 'app-projects',
  imports: [Icon, RevealGroup],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly copy = PORTFOLIO.copy.projects;
  protected readonly projects = PORTFOLIO.projects;
}
