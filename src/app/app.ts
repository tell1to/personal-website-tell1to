import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Header } from './layout/header/header';
import { MotionService } from './shared/motion-mode';
import { Footer } from './layout/footer/footer';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Skills } from './sections/skills/skills';
import { Projects } from './sections/projects/projects';
import { Experience } from './sections/experience/experience';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Hero, About, Skills, Projects, Experience, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  constructor() {
    // No hay interruptor de animaciones: el servicio mantiene
    // `<html data-motion>` en sintonía con la preferencia del sistema.
    inject(MotionService);
  }
}
