import type { Portfolio } from './portfolio.models';

/**
 * ============================================================================
 *  EDITA ESTE ARCHIVO PARA PERSONALIZAR TU PORTAFOLIO
 * ============================================================================
 *
 *  Todo el contenido de la landing vive aquí: no hace falta tocar ningún
 *  componente. Cambia los textos y la página se actualiza sola.
 *
 *  Guía rápida:
 *   1. `profile`  -> tu nombre, rol, bio, correo, teléfono y ubicación.
 *                    Incluye `stats` (números animados) y `facts` (texto).
 *   2. `socials`  -> tus redes. Los iconos disponibles están en
 *                    `src/app/shared/icon/icon.ts` (github, linkedin, x, globe,
 *                    mail, phone, mapPin, external, download, etc.).
 *   3. `skills`   -> tus tecnologías agrupadas por área.
 *   4. `projects` -> tus proyectos. Puedes dejar `demoUrl`/`repoUrl` vacíos.
 *   5. `experience` / `education` -> tu trayectoria (el más reciente primero).
 *   6. `copy`     -> los títulos y bajadas de cada sección.
 *
 *  Notas:
 *   - Si dejas `profile.avatarUrl` vacío se muestra un monograma con tus
 *     iniciales. Para usar una foto, ponla en `public/images/` y escribe la
 *     ruta sin barra inicial (por ejemplo `avatarUrl: 'images/avatar.webp'`),
 *     así también funciona si el sitio se publica en un subdirectorio.
 *   - Si dejas `profile.resumeUrl` vacío se oculta el botón "Descargar CV".
 *   - Los `id` de `nav` deben coincidir con los id de las secciones para que
 *     la navegación y el resaltado del menú funcionen.
 */
export const PORTFOLIO: Portfolio = {
  nav: [
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'skills', label: 'Skills' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'experiencia', label: 'Trayectoria' },
    { id: 'contacto', label: 'Contacto' },
  ],

  profile: {
    name: 'Mateo Murillo',
    role: 'Tecnólogo Superior en Desarrollo de Software',
    tagline:
      'Tecnólogo Superior en Desarrollo de Software con experiencia en prácticas en desarrollo web, bases de datos, automatización y entornos SAP. Busco aportar y seguir creciendo en un equipo de desarrollo.',
    location: 'Quito - Ecuador',
    availability: 'Disponible para mi primera oportunidad',
    email: 'hugomateomurillo22@gmail.com',
    phone: '0963522505',
    avatarUrl: 'images/avatar.webp',
    resumeUrl: '',
    bio: [
      'Soy tecnólogo en Desarrollo de Software, interesado en seguir creciendo en el área tecnológica y adquirir experiencia profesional en el desarrollo de soluciones de software.',
      'Durante mi formación he adquirido conocimientos en desarrollo web, backend, bases de datos y herramientas de control de versiones, además de fundamentos de arquitectura de software, QA y metodologías ágiles como Scrum.',
      'Tengo conocimientos básicos en tecnologías como JavaScript, TypeScript, Python, Angular, Node.js, Dart y Flutter, así como experiencia trabajando con bases de datos PostgreSQL y MongoDB.',
      'También he trabajado con Git y GitHub y he tenido acercamiento a entornos empresariales mediante SAP y herramientas de automatización.',
      'Me interesa continuar fortaleciendo mis conocimientos mediante proyectos y experiencia práctica, especialmente en áreas relacionadas con el desarrollo de software y la creación de soluciones tecnológicas. Actualmente busco oportunidades que me permitan seguir aprendiendo, aportar mis conocimientos y desarrollar experiencia profesional dentro del área de tecnología.',
    ],
    // Números de la ficha rápida: se animan de 0 a `countTo` al entrar en
    // pantalla. `suffix` es el texto que va pegado al número.
    stats: [
      { label: 'Años de formación', countTo: 3 },
      { label: 'Tecnologías aprendidas', countTo: 12 },
      { label: 'Certificaciones', countTo: 1 },
    ],
    facts: [
      { label: 'Ubicación', value: 'Quito - Ecuador' },
      { label: 'Idiomas', value: 'Español · Inglés A2' },
      { label: 'Modalidad', value: 'Remoto · Híbrido' },
      { label: 'Disponibilidad', value: 'Inmediata' },
    ],
  },

  socials: [
    { label: 'GitHub', url: 'https://github.com/tell1to', icon: 'github' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/hugo-mateo-murillo-donoso-45258743b/',
      icon: 'linkedin',
    },
  ],

  skills: [
    {
      title: 'Desarrollo web y móvil',
      description: 'Interfaces para web y móvil, con foco en un código claro.',
      icon: 'code',
      items: [
        'Angular',
        'Angular CLI',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'Dart',
        'Flutter',
      ],
    },
    {
      title: 'Backend y bases de datos',
      description: 'Lógica de servidor y modelado de datos.',
      icon: 'server',
      items: ['Node.js', 'Python', 'MySQL', 'PostgreSQL', 'MongoDB'],
    },
    {
      title: 'Herramientas y prácticas',
      description: 'Lo que acompaña al código en el día a día.',
      icon: 'sparkles',
      items: [
        'Git',
        'GitHub',
        'Scrum',
        'QA',
        'Arquitectura de software',
        'RPA',
        'Tricentis Tosca',
        'SAP S/4HANA',
        'SAP Analytics Cloud',
        'SAP Datasphere',
        'SAP Cloud ALM',
      ],
    },
  ],

  projects: [
    {
      title: 'Aplicación web con SSO para gestión de información',
      summary:
        'Aplicación web con inicio de sesión único (Google y Facebook) integrada a bases de datos MySQL y MongoDB para la gestión de la información del negocio. Desarrollada durante las prácticas en Grupo KFC Ecuador.',
      tags: ['SSO', 'MySQL', 'MongoDB', 'Desarrollo web'],
      year: '2025',
      highlight: true,
      demoUrl: '',
      repoUrl: '',
    },
    {
      title: 'Automatización de datos maestros en SAP S/4HANA',
      summary:
        'Sistema piloto para la modificación de datos maestros de activos fijos en SAP S/4HANA con Tricentis SAP Cloud ALM, orientado a reducir la carga de trabajo manual del equipo.',
      tags: ['SAP S/4HANA', 'SAP Cloud ALM', 'Tricentis', 'RPA'],
      year: '2024 — 2025',
      demoUrl: '',
      repoUrl: '',
    },
    {
      title: 'Análisis de información del negocio con SAP Analytics Cloud',
      summary:
        'Proyecto piloto con SAP Analytics Cloud y SAP Datasphere para unificar, modelar y analizar la información del negocio en un solo entorno.',
      tags: ['SAP Analytics Cloud', 'SAP Datasphere', 'Análisis de datos'],
      year: '2024 — 2025',
      demoUrl: '',
      repoUrl: '',
    },
    {
      title: 'Página web con operaciones CRUD',
      summary:
        'Página web con operaciones CRUD para la gestión de la información del negocio. Desarrollada durante las prácticas en Amauta-Tech.',
      tags: ['CRUD', 'Desarrollo web', 'Bases de datos'],
      year: '2025 — 2026',
      demoUrl: '',
      repoUrl: '',
    },
  ],

  experience: [
    {
      role: 'Practicante',
      org: 'Instituto de Capacitación y Especialización Amauta-Tech S.A.S. B.I.C.',
      period: 'dic. 2025 — ene. 2026',
      description:
        'Desarrollé una página web con operaciones CRUD para la gestión de la información del negocio.',
    },
    {
      role: 'Practicante',
      org: 'Grupo KFC Ecuador',
      period: 'ene. 2024 — ago. 2025',
      description:
        'Participé en proyectos de automatización, análisis de datos y desarrollo web en entornos SAP.',
      highlights: [
        'Diseñé un sistema piloto de automatización para la modificación de datos maestros de activos fijos en SAP S/4HANA con Tricentis SAP Cloud ALM, reduciendo la carga de trabajo manual del equipo.',
        'Desarrollé un proyecto piloto con SAP Analytics Cloud y SAP Datasphere para unificar, modelar y analizar información del negocio en un solo entorno.',
        'Implementé una aplicación web con SSO (Google y Facebook) integrada a bases de datos MySQL y MongoDB para la gestión de información del negocio.',
        'Documenté el proceso de migración de datos de SAP a Blob Storage y elaboré el manual operativo del bot para la anulación de comprobantes del SRI.',
      ],
    },
  ],

  education: [
    {
      title: 'Tecnólogo Superior en Desarrollo de Software',
      org: 'Instituto Superior Tecnológico de Turismo y Patrimonio "Yavirac"',
      period: 'oct. 2023 — sept. 2026',
      description:
        'Titulado. Enfoque en desarrollo de software orientado a aplicaciones web y móviles: bases de datos SQL y NoSQL, frontend, backend, QA, arquitectura de software y ciclo de vida del desarrollo.',
    },
    {
      title: 'Scrum Foundation',
      org: 'Certificación en fundamentos de Scrum',
      period: 'jun. 2024',
      description:
        'Certificación en el marco ágil Scrum: roles, eventos y artefactos para la gestión de proyectos de desarrollo.',
    },
  ],

  copy: {
    about: {
      eyebrow: 'Sobre mí',
      title: 'Un poco de quién soy y cómo trabajo',
      lead: 'Estoy construyendo mi camino en el desarrollo de software: aprendo con cada proyecto y procuro que el código que escribo sea claro y mantenible.',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Las herramientas con las que construyo',
      lead: 'Tecnologías que he aprendido durante mi formación y en proyectos propios. La lista sigue creciendo.',
    },
    projects: {
      eyebrow: 'Proyectos',
      title: 'Trabajo reciente',
      lead: 'Proyectos y pilotos en los que he trabajado durante mis prácticas y mi formación.',
    },
    experience: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia y formación',
      lead: 'Un recorrido por los lugares donde he trabajado y aprendido.',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Hablemos de tu proyecto',
      lead: 'Busco oportunidades para seguir aprendiendo y aportar mis conocimientos. ¿Tienes una vacante, un proyecto o simplemente quieres saludar?',
    },
  },
};
