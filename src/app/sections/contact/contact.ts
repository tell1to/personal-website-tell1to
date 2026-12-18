import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';
import { RevealGroup } from '../../shared/reveal-group';

/** Cierre de la landing: correo destacado, datos de contacto y redes. */
@Component({
  selector: 'app-contact',
  imports: [Icon, Reveal, RevealGroup],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly profile = PORTFOLIO.profile;
  protected readonly socials = PORTFOLIO.socials;
  protected readonly copy = PORTFOLIO.copy.contact;
}
