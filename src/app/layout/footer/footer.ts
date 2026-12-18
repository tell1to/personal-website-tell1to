import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon/icon';

/** Pie de página con navegación secundaria, redes y año actual. */
@Component({
  selector: 'app-footer',
  imports: [Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly profile = PORTFOLIO.profile;
  protected readonly navItems = PORTFOLIO.nav;
  protected readonly socials = PORTFOLIO.socials;
  protected readonly year = new Date().getFullYear();
}
