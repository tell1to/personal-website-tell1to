import type { IconName } from '../shared/icon/icon';

/** Par etiqueta/valor para la ficha rápida de "Sobre mí". */
export interface Fact {
  label: string;
  value: string;
}

/** Número de la ficha rápida que se anima al entrar en pantalla. */
export interface Stat {
  label: string;
  /** Valor final del contador. */
  countTo: number;
  /** Texto que acompaña al número, por ejemplo `+`. */
  suffix?: string;
}

/** Enlace a una red social o sitio externo. */
export interface SocialLink {
  label: string;
  url: string;
  icon: IconName;
}

/** Información personal que se muestra en el hero y en contacto. */
export interface Profile {
  name: string;
  role: string;
  /** Frase corta de presentación (una o dos líneas). */
  tagline: string;
  location: string;
  /** Texto del badge de disponibilidad, ej: "Disponible para proyectos". */
  availability: string;
  email: string;
  phone: string;
  /** Ruta o URL de la foto. Si está vacía se muestra un monograma. */
  avatarUrl: string;
  /** URL pública del CV. Si está vacía se oculta el botón de descarga. */
  resumeUrl: string;
  /** Párrafos de la biografía. */
  bio: string[];
  /** Números destacados de la ficha rápida (se animan al entrar en pantalla). */
  stats: Stat[];
  facts: Fact[];
}

/** Item del menú de navegación. `id` debe coincidir con el id de la sección. */
export interface NavItem {
  id: string;
  label: string;
}

/** Título y descripción de una sección (para no tocar los componentes). */
export interface SectionCopy {
  eyebrow: string;
  title: string;
  lead: string;
}

/** Grupo de tecnologías agrupadas por área. */
export interface SkillGroup {
  title: string;
  description: string;
  icon: IconName;
  items: string[];
}

/** Proyecto del portafolio. */
export interface Project {
  title: string;
  summary: string;
  tags: string[];
  year: string;
  /** Marca el proyecto como destacado (ocupa más espacio en la grilla). */
  highlight?: boolean;
  /** Deja la cadena vacía o elimina la propiedad para ocultar el enlace. */
  demoUrl?: string;
  repoUrl?: string;
}

/** Item de experiencia laboral. */
export interface TimelineItem {
  role: string;
  org: string;
  period: string;
  location?: string;
  description: string;
  highlights?: string[];
  /** Muestra el badge "Actual". */
  current?: boolean;
}

/** Item de formación académica. */
export interface EducationItem {
  title: string;
  org: string;
  period: string;
  description?: string;
}

/** Contenido completo de la landing. */
export interface Portfolio {
  nav: NavItem[];
  profile: Profile;
  socials: SocialLink[];
  skills: SkillGroup[];
  projects: Project[];
  experience: TimelineItem[];
  education: EducationItem[];
  copy: {
    about: SectionCopy;
    skills: SectionCopy;
    projects: SectionCopy;
    experience: SectionCopy;
    contact: SectionCopy;
  };
}
