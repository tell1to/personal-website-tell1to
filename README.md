# Portafolio virtual

Landing page de portafolio personal **de una sola página** (scroll continuo),
construida con **Angular 21** (componentes standalone, signals, zoneless y
`OnPush`), SCSS puro y **cero dependencias externas de UI o de iconos**.

Es el portafolio de **Mateo Murillo**, tecnólogo superior en Desarrollo de Software
(Quito, Ecuador). No hay router ni rutas: `app.html` monta el header, seis
secciones y el footer.

## Empezar

```bash
npm install
npm start
```

Abre `http://localhost:4200`. La app se recarga al guardar cambios.

```bash
npm run build   # build de producción en dist/portafolio
npm test        # tests unitarios (Vitest + jsdom)
```

No hay script de lint: la verificación se apoya en el build, los tests y
Prettier (`npx prettier --write .`).

## Personalizar el contenido

**Todo el contenido vive en un solo archivo:**
[`src/app/data/portfolio.data.ts`](src/app/data/portfolio.data.ts). Los modelos
que definen su forma están en
[`src/app/data/portfolio.models.ts`](src/app/data/portfolio.models.ts).

| Sección del archivo        | Qué controla                                                                                                                |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `nav`                      | Enlaces del menú. El `id` de cada item debe coincidir con el `id` de su sección                                             |
| `profile`                  | Nombre, rol, `tagline`, `availability`, bio, correo, teléfono, ubicación, foto, CV y la ficha del aside (`stats` y `facts`) |
| `profile.stats`            | Los tres números animados de la ficha: `countTo` es el valor final y `suffix` el texto pegado (`+`, `%`…)                   |
| `profile.facts`            | Pares etiqueta/valor de la ficha rápida (ubicación, idiomas, modalidad…)                                                    |
| `socials`                  | Redes y sitios externos. Iconos de marca disponibles: `github`, `linkedin`, `x`, `globe`                                    |
| `skills`                   | Tecnologías agrupadas por área, con `title`, `description`, `icon` e `items` (los chips)                                    |
| `projects`                 | Proyectos con resumen, tags, año, `highlight` y enlaces (demo / repositorio)                                                |
| `experience` / `education` | Trayectoria laboral y académica. El orden del array es el orden en pantalla (el más reciente primero)                       |
| `copy`                     | `eyebrow`, `title` y `lead` de cada sección                                                                                 |

Notas:

- **Foto:** deja `profile.avatarUrl` vacío para mostrar un monograma con tus
  iniciales, o guarda tu imagen en `public/images/` y escribe la ruta relativa:
  `avatarUrl: 'images/avatar.webp'` (sin `/` inicial).
- **Imágenes:** todo lo que pongas en `public/images/` se copia tal cual al
  build y queda disponible en `/images/…`. Usa nombres en kebab-case y sin
  espacios (`avatar-mateo.webp`, `proyecto-inventario.webp`), prefiere WebP o
  JPG y comprime antes de subir: el avatar se muestra a 88 px (176 px en 2×),
  así que 256×256 basta; las capturas de 1200 px de ancho suelen bastar. Los
  archivos se versionan con el proyecto, así que conviene mantenerlos por
  debajo de ~200 kB.
- **CV:** con `profile.resumeUrl` vacío se oculta el botón de descarga. Si pones
  `resumeUrl: 'cv.pdf'`, coloca el PDF en `public/cv.pdf`.
- **Enlaces:** pon `demoUrl` / `repoUrl` en `''` para ocultar ese botón. Ambos
  abren en pestaña nueva con `rel="noopener noreferrer"`.
- **Navegación:** los `id` de `nav` (`sobre-mi`, `skills`, `proyectos`,
  `experiencia`, `contacto`) coinciden con los de las secciones. El hero usa
  `id="inicio"` pero no está en `nav`; si lo añades, agrégalo a `PORTFOLIO.nav`
  para que el resaltado del menú lo tenga en cuenta.
- **Listas vacías:** `projects` tiene un `@empty` («Pronto publicaré nuevos
  proyectos aquí»), así que puedes dejarlo en `[]`. `skills` y `experience` no
  lo tienen: si los vacías, revisa el estado vacío de su sección.
- **Contenido nuevo:** primero amplía la interfaz en `portfolio.models.ts` y
  luego rellena el dato. Un campo opcional (`?`) permite ocultar la pieza en el
  template sin inventar textos.
- **SEO:** título, descripción, `author`, `og:*` y `theme-color` están en
  [`src/index.html`](src/index.html). El `theme-color` lo actualiza el script
  anti-parpadeo según el tema activo.

Los **22 iconos** disponibles están en
[`src/app/shared/icon/icon.ts`](src/app/shared/icon/icon.ts) (SVG inline, sin
librerías): marcas (`github`, `linkedin`, `x`), interfaz (`globe`, `mail`,
`phone`, `mapPin`, `external`, `arrowDown`, `arrowRight`, `download`, `menu`,
`close`, `sun`, `moon`, `check`) y contenido (`code`, `server`, `database`,
`sparkles`, `briefcase`, `graduation`). Para añadir uno, suma su nombre a la
unión `IconName` y su `@case` con el SVG.

## Estado del contenido (diciembre 2026)

**Ya es real y está tomado de `CV_Mateo_Murillo.md`:** nombre, rol
(«Tecnólogo Superior en Desarrollo de Software»), `tagline`, `availability`,
ubicación, correo, teléfono, la bio, los tres `stats`, los `facts`, GitHub y
LinkedIn, los tres grupos de skills, `projects` (cuatro proyectos y pilotos de
las prácticas, sin enlaces ni métricas inventadas), `experience` (prácticas en
Amauta-Tech y Grupo KFC Ecuador), `education` (Tecnólogo Superior en Desarrollo
de Software · Instituto Superior Tecnológico de Turismo y Patrimonio «Yavirac» ·
2023 — 2026, y la certificación Scrum Foundation) y el `copy` de las seis
secciones.

**Sigue pendiente:**

1. **`profile.resumeUrl`** — vacío: no hay botón de CV.
2. **Avatar** — integrado (`images/avatar.webp`), pero conviene reducirlo a
   ~256 px.
3. **Teléfono** — está en formato local (`0963522505`). Si el sitio se comparte
   fuera de Ecuador, usa `+593 96 352 2505` en el `href="tel:"`.
4. **SEO social** — no hay `og:image` ni `og:url`; `twitter:card` declara
   `summary_large_image` sin imagen. Hace falta una URL publicada y una imagen
   de 1200×630 en `public/images/`.

## Estructura

```
src/
├─ index.html        # metadatos, SEO y script inline de tema/animaciones
├─ main.ts           # bootstrapApplication(App, appConfig)
├─ styles.scss       # sistema de diseño: tokens, reset, utilidades y .card
├─ styles/
│  └─ _glass.scss    # mixins surface / backdrop del glassmorphism
└─ app/
   ├─ app.ts / app.html   # shell: header + secciones + footer
   ├─ data/               # modelos + contenido editable
   ├─ layout/             # header (nav fija, menú móvil, tema) y footer
   ├─ sections/           # hero, about, skills, projects, experience, contact
   └─ shared/
      ├─ icon/icon.ts    # icono SVG inline y tipo IconName
      ├─ theme.ts        # ThemeService (claro/oscuro)
      ├─ motion-mode.ts  # MotionService (animaciones)
      ├─ motion.ts       # utilidades: storage defensivo, media queries, observer
      ├─ reveal.ts       # appReveal + appRevealFrom
      ├─ reveal-group.ts # appRevealGroup (+ revealStep, revealMaxIndex)
      └─ count-up.ts     # [appCountUp]
```

Cada sección lee solo su fragmento de `PORTFOLIO`; ningún componente contiene
textos del sitio.

## Diseño

Estilo **glassmorphism**: superficies translúcidas con desenfoque de fondo
sobre un patrón ambiental. Los colores, tipografías, radios y espaciados se
controlan con custom properties definidas en `:root` dentro de
`src/styles.scss`, así que puedes cambiar el acento o el fondo sin tocar los
componentes:

```scss
:root {
  --accent: #1f4fe0; /* azul de interacción: enlaces, eyebrows, iconos */
  --navy: #0b2545; /* azul marino: botones, badges y superficies */
  --bg: #ffffff; /* fondo base */
  --ok: #22a06b; /* verde de estado («disponible») */
  --section-y: clamp(4.5rem, 10vw, 7.5rem);
}
```

### Dos azules, dos funciones

| Familia                  | Tokens                                                                   | Dónde se usa                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Acento (azul vivo)       | `--accent`, `--accent-ink`, `--accent-soft`                              | Enlaces, `eyebrow` de sección, iconos de acción, foco                                                                      |
| Azul marino (secundario) | `--navy`, `--navy-hover`, `--navy-contrast`, `--navy-ink`, `--navy-soft` | Botones primarios, badges, números de la ficha rápida, monograma, iconos de skills, tarjeta destacada y el lavado del hero |

Ambas familias viven también en `dark-tokens` con valores recalibrados para
fondo oscuro; nunca las escribas a mano en un componente. Para un color nuevo,
añádelo en `:root` **y** en el mixin `dark-tokens`.

El verde de estado usa `--ok` y `--ok-ring` (el halo del indicador), también
redefinidos en oscuro.

### Accesibilidad

Decisiones que hay que mantener al añadir UI:

- **Contraste:** `--ink-3` (etiquetas de 12–13 px, periodos, pie) se oscureció a
  `#6b6f77` para pasar AA (~5:1 sobre blanco; en oscuro ya cumplía). Un gris
  terciario nuevo debe medirse antes de usarlo como texto.
- **Área táctil:** los botones del header miden 44×44 px (2.75rem). No bajes de
  ahí en controles táctiles.
- **Foco:** `:focus-visible` global con el color de acento; no lo elimines.
- **Saltar contenido:** `.skip-link` apunta a `#contenido`.
- **Texto solo para lectores:** los números animados van `aria-hidden` y su
  valor final se repite en `.sr-only`. Los enlaces de proyecto añaden
  «de {título}» en `.sr-only`.

### Glassmorphism

El vidrio vive en [`src/styles/_glass.scss`](src/styles/_glass.scss), con dos
mixins reutilizables: `surface` (fondo + borde + brillo superior + sombra) y
`backdrop` (solo el desenfoque). Se importan con `@use` desde `styles.scss` y
desde los componentes que los necesitan.

- **Qué es de vidrio:** las tarjetas (`.card`: proyectos, skills y la ficha de
  «Sobre mí»), la barra del header y el menú móvil.
- **Tokens** en `:root` (recalibrados en `dark-tokens`): `--glass-blur` (y
  `--glass-blur-soft` para la barra), `--glass-saturate`, `--glass-bg`,
  `--glass-bg-strong`, `--glass-bg-soft`, `--glass-border`, `--glass-highlight`,
  `--glass-shadow`, `--glass-border-strong` y `--glass-shadow-hover`.
- **Móvil:** por debajo de **860 px** el radio baja a 16 px (y 10 px para la
  barra). El coste de `backdrop-filter` crece con el área y el radio; si el
  scroll se siente pesado en un móvil, ese es el primer sitio donde recortar.
- **Fondo ambiental:** una capa fija `body::before` con un patrón de rejilla y
  lavados de color (`--backdrop-accent`, `--backdrop-navy`, `--backdrop-line`).
  Es lo que da «algo que difuminar» al vidrio. Para usar una imagen propia,
  define `--backdrop-image: url('images/fondo.jpg')` (coloca el archivo en
  `public/images/`). La capa sobresale 150 px por la derecha y por abajo
  (`inset: 0 -150px -150px 0`) y los degradados se miden en `vw`/`vh` a propósito: en móviles el viewport visible cambia unos píxeles al mostrar u
  ocultar la barra del navegador, y una capa fija del tamaño exacto deja un
  corte vertical sin degradado ni cuadrícula. El sobrante lo recorta el
  `overflow-x: clip` de `html` y `body`. Además, `html` y `.section` recortan
  en horizontal para que los `appReveal` laterales (que se desplazan 60 px
  fuera de su columna antes de revelarse) no agranden el documento ni hagan
  que el navegador móvil reescale la página.
- **Secciones suaves:** `.section--soft` usa `--section-soft-bg` translúcido
  para dejar ver el patrón; lo usan skills, trayectoria y contacto.
- **Respaldo:** con `@supports not (backdrop-filter)` el fondo se vuelve más
  opaco para no perder legibilidad.

> **Aviso importante:** no pongas `backdrop-filter` (ni `filter`/`transform`) en
> `.site-header`. Un efecto así convierte al header en el bloque contenedor del
> menú móvil (que es `position: fixed`) y el panel pierde su altura. El
> desenfoque de la barra vive en `.site-header::before`, no en el propio header.

### Cabecera y menú móvil

La barra superior está siempre ligeramente difuminada y se vuelve más opaca al
hacer scroll. El enlace de la sección activa se resalta con el azul marino
(`background: var(--navy)`). La sección activa se detecta con un
`IntersectionObserver` de `rootMargin` negativo, de modo que el enlace cambia
cuando la sección cruza el centro del viewport.

Por debajo de **860 px** la navegación pasa a un menú hamburguesa. El panel
ocupa la pantalla bajo el header, con fondo de vidrio, y sus filas son amplias y
redondeadas, numeradas (`01`, `02`, …) mediante contadores CSS, sin tocar el
HTML. El enlace activo usa `--navy-soft` con `--navy-ink`. El menú abre con un
breve fade, respeta `prefers-reduced-motion` / `data-motion`, se cierra con
`Escape` y bloquea el scroll del documento (`no-scroll`). Al abrirse, el foco
entra en el primer enlace y el resto de la página queda `inert`; al cerrarse,
el foco vuelve al botón. Si la ventana pasa a ≥ 861 px, el menú se cierra y
libera el scroll, aunque el panel ya no se vea.

### Tema claro / oscuro

El icono de sol/luna del header alterna entre ambos temas. Es un botón de
alternancia: `aria-label` constante («Tema oscuro») y estado en `aria-pressed`;
el texto de acción vive en el `title`. La elección se guarda en `localStorage`
(`portafolio:theme`) y, si el visitante nunca ha pulsado el interruptor, se
respeta `prefers-color-scheme` del sistema y se sigue en vivo si este cambia.

La transición del cambio se resuelve en dos rutas, para que sea suave sin
penalizar el render:

1. **View Transitions** (navegadores compatibles): un único cross-fade en el
   compositor sobre una captura del documento. Nada de animar el DOM completo.
2. **Respaldo**: una clase temporal (`.theme-transition`) que activa las
   transiciones de color solo mientras dura el cambio y se retira al terminar:
   lee `--theme-duration` (0,6 s) y añade 120 ms de margen. Fuera de ese
   instante no existe ninguna transición global.

El círculo del nuevo tema nace en el interruptor: `ThemeService.toggle(origin)`
recibe el botón y calcula el radio hasta la esquina más lejana del viewport.

Con `prefers-reduced-motion: reduce` no se anima nada.

## Animaciones

### Preferencia de animaciones

La web sigue la preferencia de movimiento del sistema
(`prefers-reduced-motion`); no hay interruptor manual en la página.

El contrato entre el servicio y el CSS es un solo atributo en `<html>`:
`data-motion="full" | "reduced"`. Lo fija el script inline de
`src/index.html` (antes de que Angular arranque) y lo mantiene
[`MotionService`](src/app/shared/motion-mode.ts), que sigue los cambios del
sistema en vivo. Si no hay JavaScript se respeta el sistema mediante un `@media`
de respaldo.

**Regla para CSS nuevo:** el CSS de componente nunca lee clases de Angular; lee
`:root[data-motion='reduced']` (o `:root:not([data-motion='full'])`) y deja el
`@media (prefers-reduced-motion: reduce)` solo como respaldo sin JS. Así lo hace
`hero.scss` con el botón de scroll.

Con las animaciones desactivadas el contenido aparece con un fade breve y sin
desplazamiento, en vez de desaparecer por completo. Los contadores saltan
directo a su valor final.

### Intensidad

Cuatro tokens en `src/styles.scss`:

| Token               | Valor                          | Qué hace                                       |
| ------------------- | ------------------------------ | ---------------------------------------------- |
| `--reveal-duration` | `0.85s`                        | Duración de cada entrada                       |
| `--reveal-distance` | `60px`                         | Cuánto se desplaza el elemento                 |
| `--reveal-step`     | `110ms`                        | Respaldo; `RevealGroup` lo sobrescribe (90 ms) |
| `--reveal-ease`     | `cubic-bezier(0.4, 0, 0.2, 1)` | Curva del movimiento                           |

El _easing_ importa más de lo que parece: un `ease-out` agresivo completa ~75%
del recorrido en los primeros 150 ms y el resto pasa desapercibido, así que la
animación «no se siente». La curva por defecto arranca suave y reparte el
movimiento durante toda la duración.

### Entrada al hacer scroll

| API                             | Tipo      | Para qué                                                                  |
| ------------------------------- | --------- | ------------------------------------------------------------------------- |
| `appReveal`                     | directiva | Un elemento suelto. `[appReveal]="120"` retrasa en ms                     |
| `appRevealFrom`                 | `input()` | Dirección de `appReveal`: `up` (defecto), `down`, `left`, `right`, `zoom` |
| `appRevealGroup`                | directiva | Contenedores: revela los hijos uno tras otro con un solo observer         |
| `revealStep` / `revealMaxIndex` | `input()` | Separación entre hijos (90 ms) y tope del escalonado (índice 8)           |
| `[appCountUp]`                  | directiva | Contador animado. `countSuffix` añade texto, `countDuration` la duración  |

`appRevealFrom`, `revealStep` y `revealMaxIndex` **no son directivas**: son
inputs de `Reveal` / `RevealGroup` y solo funcionan junto a ellas.

```html
<div class="section-head" appRevealGroup>
  <!-- los hijos entran en cascada desde abajo -->
</div>

<ol class="timeline" appRevealGroup="left">
  <!-- entran desde la izquierda -->
</ol>

<aside appReveal appRevealFrom="right">...</aside>

<span [appCountUp]="3" countSuffix="+"></span>
```

`RevealGroup` escribe `--reveal-index` y `--reveal-step` en cada hijo y añade
`.reveal`; el observer es del contenedor, no de cada hijo. Los hijos deben
existir en el primer render (listas estáticas). El `--reveal-step` que escribe
el grupo (90 ms por defecto) tapa al token de `:root` (110 ms); ver «Desajustes
conocidos».

Solo se animan `opacity` y `transform` (resolubles en el compositor) y **no se
usa `will-change`**: promover cientos de capas cuesta más memoria que la propia
animación. Los contadores escriben en `textContent` en vez de en un signal por
frame, para no disparar detección de cambios ~60 veces por animación.

Todos los efectos respetan `data-motion` / `prefers-reduced-motion` y, si el
navegador no soporta `IntersectionObserver`, el contenido se muestra de
inmediato: nunca se queda oculto.

- Lógica del tema: [`src/app/shared/theme.ts`](src/app/shared/theme.ts)
- Paleta oscura: bloque `@mixin dark-tokens` en [`src/styles.scss`](src/styles.scss)
- Script anti-parpadeo (aplica tema y animaciones antes de que cargue Angular):
  [`src/index.html`](src/index.html)

## Rendimiento

Instantánea del build de producción (diciembre 2026), para detectar
regresiones: **196,57 kB iniciales** (53,88 kB transferidos) y **11,42 kB de
CSS global** (2,58 kB transferidos). Los presupuestos de `angular.json` son
500 kB de aviso y 1 MB de error para el bundle inicial, y 4 kB / 8 kB por
componente. No hay fuentes web (la tipografía es la del sistema) y los iconos
son SVG inline; la única imagen es el avatar (`public/images/avatar.webp`, 117
kB, 1121×1401, sobredimensionado para mostrarse a 88 px).

Puntos caros hoy, si alguna vez se mide una caída de FPS:

1. **Vidrio.** Ocho `.card` más la barra del header, todas con
   `backdrop-filter`, sobre una capa fija con tres degradados radiales, dos
   lineales (rejilla) y una imagen opcional (`body::before`). Es lo primero que
   se debería medir y, si hace falta, convertir a fondo sólido en móvil.
2. **`backdrop-filter` en un ancestro de `position: fixed`** rompe el
   posicionamiento (ver aviso en Glassmorphism). El desenfoque del header vive
   en un pseudo-elemento justo por eso.
3. **Listener de `scroll` del header** sin `requestAnimationFrame`: el signal
   deduplica, pero solo cambia entre dos estados. Si el header empieza a
   depender de la posición exacta, envuélvelo en rAF.
4. **Animación infinita del botón de scroll del hero**: solo `transform`, pero
   mantiene el compositor activo mientras la sección está visible; se apaga con
   movimiento reducido.

No se han hecho mediciones en navegador (Lighthouse, trazas de rendimiento): los
números de arriba son del bundle, no de FPS.

## Desajustes conocidos (documentación ↔ código)

Puntos donde la documentación puede llevar a una decisión equivocada. Revísalos
antes de tocar animaciones o convenciones de nombres.

1. **`data-motion` se lee antes que `prefers-reduced-motion`.**
   `isMotionReduced()` en [`motion.ts`](src/app/shared/motion.ts) hace que el
   atributo mande sobre la media query. Como el atributo ya se calcula a partir
   del sistema, en la práctica coinciden; pero si alguien escribe
   `data-motion="full"` a mano, desactiva el modo reducido. La frase «todo
   respeta `prefers-reduced-motion`» es demasiado absoluta.

2. **`--reveal-step` duplicado.** El token de `:root` vale `110ms`, pero
   `RevealGroup` escribe `--reveal-step` en cada hijo desde su input
   `revealStep` (90 ms por defecto); en la práctica manda el input.
3. **Doble compensación de anclas.** `html` tiene `scroll-padding-top` (altura
   del header + 1rem) y `.section` además `scroll-margin-top` (altura del
   header): el destino del ancla queda más abajo de lo necesario.
4. **`color-mix()` sin respaldo.** Los tokens de vidrio y del fondo usan
   `color-mix`; en motores que no lo soportan la superficie queda transparente
   (solo hay respaldo para `backdrop-filter`).
5. **Listas vacías y tests.** `projects` tiene `@empty`, pero
   `portfolio.data.spec.ts` exige `projects`, `skills`, `experience` y
   `education` no vacíos; `app.spec.ts` espera `--reveal-index === index`
   aunque `RevealGroup` lo limita a `revealMaxIndex` (hoy ningún grupo supera 8
   hijos).

**Resueltos (diciembre 2026):** el corte del fondo en móvil (que desaparecía
al llegar al final) se debía al desborde horizontal de los reveals laterales;
se corrigió con `overflow-x: clip` en `html` y `.section` (ver «Glassmorphism»).

**Resueltos (noviembre 2026):** el «interruptor fantasma» de animaciones ya no
existe. [`MotionService`](src/app/shared/motion-mode.ts) solo refleja la
preferencia del sistema (sin `toggle()`, `isFull`, `icon` ni `toggleLabel`), el
script inline de [`src/index.html`](src/index.html) ya no lee
`portafolio:motion` y los iconos `motion` / `motionOff` se retiraron. También se
corrigieron en `CLAUDE.md` la convención BEM en inglés, `appRevealFrom` como
input y los umbrales de aviso de los budgets.
