# CLAUDE.md

Guía de contexto para agentes de IA (y personas) que trabajen en este
repositorio. Describe qué es el proyecto, con qué está construido, cómo se usa
cada tecnología y las reglas que mantienen el código escalable y sostenible.

---

## 1. Qué es este proyecto

Landing page de **portafolio personal** (una sola página, scroll continuo).
Construida con **Angular 21**, componentes standalone, signals y **zoneless**,
con SCSS puro y **cero dependencias externas de UI o iconos**.

Objetivo de diseño: sitio estático, rápido, accesible y fácil de personalizar
sin tocar los componentes. Todo el contenido editable vive en un solo archivo.

- Repo: `portafolio`
- Punto de entrada: `src/main.ts` → `bootstrapApplication(App, appConfig)`
- Salida de build de producción: `dist/portafolio`

---

## 2. Stack y versiones

| Tecnología | Versión   | Rol en el proyecto                                                        |
| ---------- | --------- | ------------------------------------------------------------------------- |
| Angular    | `^21.2.0` | Framework de UI. Componentes standalone, signals, zoneless, `OnPush`.     |
| TypeScript | `~5.9.2`  | Modo `strict` completo + `strictTemplates`.                               |
| SCSS       | —         | Estilos globales y de componente. Sistema de diseño por tokens.           |
| Vitest     | `^4.0.8`  | Tests unitarios (builder `@angular/build:unit-test`).                     |
| jsdom      | `^28.0.0` | Entorno DOM para los tests.                                               |
| RxJS       | `~7.8.0`  | Presente como dependencia del framework; casi no se usa de forma directa. |
| Prettier   | `^3.8.1`  | Formato (`printWidth: 100`, comillas simples, parser `angular` en HTML).  |

No hay librería de componentes, iconos ni animaciones: todo es Angular + CSS.
**No añadas dependencias nuevas sin una razón fuerte**; el valor del proyecto
está, en parte, en no tenerlas.

### Comandos

```bash
npm install          # instalar dependencias
npm start            # servidor de desarrollo en http://localhost:4200
npm run build        # build de producción en dist/portafolio
npm test             # tests unitarios (Vitest)
npx prettier --write .   # formatear
```

> No hay script de lint configurado. La verificación se apoya en el build,
> los tests y Prettier.

---

## 3. Estructura del código

```
public/
├─ favicon.ico
└─ images/                 # imágenes del sitio (foto, capturas, og:image)

src/
├─ index.html              # metadatos, SEO y script inline anti-parpadeo
├─ main.ts                 # bootstrap de la aplicación
├─ styles.scss             # SISTEMA DE DISEÑO: tokens, reset, utilidades globales
├─ styles/
│  └─ _glass.scss          # mixins de vidrio (glassmorphism) reutilizables
└─ app/
   ├─ app.config.ts        # providers globales (solo error listeners)
   ├─ app.ts / app.html    # shell: header + secciones + footer
   ├─ data/
   │  ├─ portfolio.models.ts   # contratos TypeScript (fuente de verdad del contenido)
   │  └─ portfolio.data.ts     # CONTENIDO editable (objeto `PORTFOLIO`)
   ├─ layout/
   │  ├─ header/               # nav fija, menú móvil numerado, interruptor de tema
   │  └─ footer/
   ├─ sections/                # hero, about, skills, projects, experience, contact
   └─ shared/
      ├─ icon/icon.ts          # componente de icono SVG inline + tipo `IconName`
      ├─ theme.ts              # ThemeService (claro/oscuro)
      ├─ motion-mode.ts        # MotionService (preferencia de animaciones)
      ├─ motion.ts             # utilidades compartidas de media queries / observer
      ├─ reveal.ts             # directiva `appReveal`
      ├─ reveal-group.ts       # directiva `appRevealGroup` (escalonado)
      └─ count-up.ts           # directiva `[appCountUp]` (contadores)
```

### Imágenes y otros estáticos

`public/` se copia tal cual al directorio del navegador
(`dist/portafolio/browser`), sin pasar por el bundler:
`public/images/foto.webp` se sirve como `images/foto.webp`. Por eso las rutas se
escriben **relativas y sin `/` inicial** (`images/foto.webp`): así funcionan
también si el sitio se publica en un subdirectorio. No hay carpeta
`src/assets`; el builder usa `public` (ver `angular.json`). Las imágenes se
versionan con el código, así que conviene comprimirlas antes de añadirlas
(WebP/JPG, ~200 kB como referencia).

La foto de perfil ya está integrada: `public/images/avatar.webp`, referenciada
desde `profile.avatarUrl` como `images/avatar.webp`. Se muestra a 88 px (`176`
en pantallas 2×), así que no necesita más de ~256 px de lado; el archivo actual
(1121×1401, 117 kB) funciona pero está sobredimensionado (punto 10 de §11).

### Principio rector: contenido ≠ presentación

El **contenido nunca vive en los componentes**. Los componentes son plantillas
de presentación que leen un objeto estático y tipado:

```
portfolio.models.ts  →  define la forma (interfaces)
portfolio.data.ts    →  exporta `PORTFOLIO: Portfolio` con el contenido real
componentes          →  importan `PORTFOLIO` y lo renderizan
```

Cada componente de sección toma solo el fragmento que necesita, p. ej.:

```ts
protected readonly copy = PORTFOLIO.copy.projects;
protected readonly projects = PORTFOLIO.projects;
```

Para cambiar textos, proyectos o experiencia **se edita únicamente
`portfolio.data.ts`**. Los modelos (`portfolio.models.ts`) son el contrato; si
el contenido crece, primero se amplía la interfaz y luego se rellena el dato.

---

## 4. Tecnologías: cómo se usan

### Angular 21 — standalone, signals, zoneless, OnPush

- **Componentes standalone.** No existe ningún `NgModule`. Cada componente
  declara sus imports directamente:

  ```ts
  @Component({
    selector: 'app-projects',
    imports: [Icon, RevealGroup],
    templateUrl: './projects.html',
    styleUrl: './projects.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  ```

- **Siempre `ChangeDetectionStrategy.OnPush`.** Todos los componentes lo usan.
  El estado reactivo se expresa con **signals** (`signal`, `computed`), nunca
  mutando campos a mano.
- **Zoneless.** No se carga `zone.js` (no hay entrada en `polyfills`). La
  detección de cambios se dispara por signals y eventos, no por monkey-patching.
  Por eso **no** dependas de mutaciones fuera de signals para refrescar la vista.
- **Inputs como signals.** Usa la función `input()` / `input.required<T>()`,
  no el decorador `@Input`:

  ```ts
  readonly name = input.required<IconName>();
  readonly size = input(20);
  ```

- **API de plantillas moderna.** Se usa control de flujo nativo (`@if`, `@for`,
  `@switch`, `@empty`), no `*ngIf` / `*ngFor`.
- **Acceso desde plantilla.** Los miembros que usa el HTML son `protected`;
  los internos, `private`. Mantén esa distinción.

### TypeScript — estricto de verdad

`tsconfig.json` activa `strict`, `noImplicitOverride`,
`noPropertyAccessFromIndexSignature`, `noImplicitReturns`,
`noFallthroughCasesInSwitch`, `isolatedModules` y, en Angular,
`strictTemplates` / `strictInputAccessModifiers`. Consecuencias prácticas:

- Tipa siempre los retornos y usa tipos de unión en lugar de `string` suelto
  (p. ej. `IconName`, `RevealDirection`, `ThemeMode`).
- Accede a índices con corchetes (`node.dataset['reveal']`), no con punto.
- Usa `import type` para importaciones que solo son de tipo.

### SCSS — sistema de diseño por tokens

`src/styles.scss` es la **fuente única del look and feel**. Define en `:root`
custom properties para color, tipografía, espaciado, radios y animación.

Regla de oro: **los componentes solo consumen tokens**, nunca colores o
medidas "mágicas". Para añadir un color, defínelo en `:root` **y** en el mixin
`dark-tokens`; ambos están en `styles.scss`.

- Tema oscuro: se aplica con `data-theme="dark"` en `<html>`, que fija el
  script inline de `index.html` antes de que arranque Angular (sin parpadeo).
  Hay un `@media (prefers-color-scheme: dark)` como respaldo sin JS.
- Utilidades globales reutilizables: `.container`, `.section`, `.section-head`,
  `.eyebrow`, `.section-title`, `.card`, `.chip`, `.badge`, `.btn`, `.sr-only`,
  `.skip-link`. Reutilízalas antes de crear estilos nuevos por componente.
- Convención de clases tipo BEM en componentes, en inglés: `project`,
  `project--featured`, `project-head`, `project-title`.

### Glassmorphism — superficies de vidrio

El estilo del sitio es **glassmorphism**. La receta vive en un partial
(`src/styles/_glass.scss`) con dos mixins, importados con `@use`:

- `surface` — fondo translúcido + borde + brillo superior + sombra +
  `backdrop-filter`.
- `backdrop` — solo el `backdrop-filter` (para elementos que ya definen su borde).

Lo usan las tarjetas (`.card`, en `styles.scss`), la barra del header y el menú
móvil. Los tokens viven en `:root` **y** en `dark-tokens`: `--glass-blur` (y
`--glass-blur-soft` para la barra), `--glass-saturate`, `--glass-bg`,
`--glass-bg-strong`, `--glass-bg-soft`, `--glass-border`, `--glass-highlight`,
`--glass-shadow`, `--glass-border-strong` y `--glass-shadow-hover`. El fondo
ambiental es una capa fija
`body::before` gobernada por `--backdrop-*` (`--backdrop-image` permite usar una
imagen propia). Esa capa sobresale por la derecha y por abajo
(`inset: 0 -150px -150px 0`) y los degradados se miden en `vw`/`vh`: en móviles
el viewport visible cambia unos píxeles al mostrar u ocultar la barra del
navegador, y una capa fija del tamaño exacto deja una franja sin degradado ni
cuadrícula (bug corregido en diciembre 2026). El `overflow-x: clip` del `body`
recorta el sobrante. No lo reviertas a `inset: 0` ni a porcentajes.

Reglas al tocar el vidrio:

- **Nunca pongas `backdrop-filter` (ni `filter`/`transform`) en un ancestro de un
  elemento `position: fixed`** que dependa del viewport. Ese ancestro pasa a ser
  su bloque contenedor y el elemento pierde su tamaño (fue el bug del menú
  móvil). El desenfoque del header vive en `.site-header::before`, no en
  `.site-header`.
- El vidrio es caro de renderizar: aplícalo a pocos elementos y evita
  multiplicar capas.
- Con `@supports not (backdrop-filter)` debe existir un respaldo con fondo más
  opaco.

### Iconos — SVG inline, sin dependencias

`src/app/shared/icon/icon.ts` es un componente con un `@switch` que dibuja los
trazos SVG y un tipo unión `IconName`. Para añadir un icono:

1. Añade su nombre a la unión `IconName`.
2. Añade un `@case` con su SVG (usa `aria-hidden="true"`; el color se hereda
   por `currentColor`).

### Animaciones — CSS + IntersectionObserver

Contrato: un atributo en `<html>`, `data-motion="full" | "reduced"`, que fija el
script inline de `index.html` y mantiene `MotionService`. El CSS nunca lee clases
de Angular: lee ese atributo, y así funciona incluso antes de arrancar Angular.

Directivas disponibles:

- `appReveal` — revela un elemento suelto. `[appReveal]="120"` para retraso.
- `appRevealFrom` — **input de `appReveal`**, no una directiva: dirección `up`
  (por defecto), `down`, `left`, `right`, `zoom`.
- `appRevealGroup` — revela los hijos en cascada con **un solo observer**;
  `revealStep` (90 ms) y `revealMaxIndex` (8) ajustan el escalonado. El
  escalonado real lo escribe `RevealGroup` en cada hijo: el token
  `--reveal-step` de `:root` (110 ms) no se aplica a los hijos de un grupo
  (ver §11.2).
- `[appCountUp]` — contador animado; `countSuffix`, `countDuration`.

Reglas de rendimiento (respetarlas al animar):

- Solo se animan `opacity` y `transform` (resolubles en el compositor).
- **Nunca `will-change`** por elemento.
- Los contadores escriben en `textContent`, no en un signal por frame.
- Todo respeta `prefers-reduced-motion`; si no hay `IntersectionObserver`, el
  contenido se muestra de inmediato (nunca queda oculto).

Ver detalle ampliado en el `README.md`.

### Persistencia de preferencias

`ThemeService` y `MotionService` siguen la preferencia del sistema en vivo. El
tema permite además una elección manual que se guarda en `localStorage`
(`portafolio:theme`); las animaciones ya no tienen interruptor, así que se
limitan a la preferencia del sistema (`data-motion`). Toda lectura/escritura
pasa por las utilidades defensivas de `motion.ts` (`readStored`,
`storePreference`, `mediaMatches`, `watchMedia`), que nunca lanzan si el
navegador las bloquea.

### Tests — Vitest + jsdom

- Archivos `*.spec.ts` junto al código fuente.
- Se usa `TestBed`, `describe` / `it` / `expect` globales (`vitest/globals`).
- Antes de escribir tests de servicios que tocan el DOM, limpia el estado:
  `localStorage.clear()`, quita `data-theme` / `data-motion` de
  `document.documentElement`. Ver `theme.spec.ts`.
- Los tests deben cubrir comportamiento, no implementación: p. ej. que el
  contenido animado nunca quede oculto, que los enlaces externos lleven
  `rel="noopener noreferrer"`, que cada id de `nav` exista como sección.

---

## 5. Reglas de escalabilidad

Estas reglas evitan que el proyecto se degrade cuando crece.

1. **El contenido crece en `data/`, no en los componentes.** Añadir un proyecto
   o un grupo de skills es añadir datos a `portfolio.data.ts`; la UI ya los
   renderiza. No dupliques bloques de markup.
2. **Añadir una sección nueva** (no secciones ya existentes):
   1. Crea un componente standalone en `src/app/sections/<nombre>/`.
   2. Impórtalo en `app.ts` y colócalo en `app.html`.
   3. Añade su `SectionCopy` a `portfolio.copy` en los modelos y en los datos.
   4. Añade el `NavItem` en `PORTFOLIO.nav`; el **`id` de `nav` debe coincidir
      exactamente con el `id` de la sección** (así funcionan la navegación y el
      resaltado del menú activo).
3. **Estado compartido → servicio `providedIn: 'root'`.** No pases estado entre
   secciones por inputs ni dupliques signals. Sigue el patrón de `ThemeService`
   / `MotionService`: signal privado, `computed` públicos, `apply()` al DOM.
4. **Extrae a `shared/`** en cuanto algo se use en dos lugares (directivas,
   utilidades, componentes de UI). No hay archivos "barrel" (`index.ts`); importa
   por ruta directa.
5. **Lazy loading cuando haya rutas.** Hoy es una sola página sin router. Si se
   añaden páginas, usa `@angular/router` con `loadComponent` y componentes
   standalone; no metas todo en el bundle inicial.
6. **Vigila el presupuesto de bundle.** `angular.json` avisa a 500 kB del bundle
   inicial y a 4 kB por componente, y falla a 1 MB y 8 kB respectivamente. Si te
   acercas, mide y optimiza antes de subir el límite.
7. **La accesibilidad no es opcional.** Todo control interactivo necesita
   `aria-label` / `aria-pressed` / `aria-expanded`; el texto que solo sirve a
   lectores de pantalla va en `.sr-only`; mantén el foco visible.

---

## 6. Reglas de mantenibilidad

1. **Un componente = una responsabilidad.** Presentación en el componente,
   datos en `data/`, lógica reutilizable en `shared/`.
2. **Libera recursos siempre.** Registra listeners y observers y límpialos en
   `ngOnDestroy` o vía `DestroyRef.onDestroy`. Nunca dejes un
   `IntersectionObserver`, un listener de scroll o un `setTimeout` sin limpiar.
   Patrón: guarda la función de limpieza que devuelven las utilidades
   (`onEnterViewport`, `watchMedia`) y llámala al destruir.
3. **Código defensivo con las APIs del navegador.** Asume que `localStorage`,
   `matchMedia`, `IntersectionObserver`, `requestAnimationFrame` y
   `startViewTransition` pueden faltar o lanzar. Todo accede con comprobación de
   tipo y `try/catch`, y siempre hay un camino alternativo que **muestra el
   contenido**. Ver `theme.ts` y `motion.ts`.
4. **Sin `any`.** Si un API no está tipado (p. ej. View Transitions), declara
   una interfaz mínima local como `ViewTransitionHandle` y narrow con
   `typeof`. No desactives `strict` ni uses `@ts-ignore`.
5. **No metas lógica en el HTML más allá de lo trivial.** Los `@if` / `@for` son
   para control de flujo; los cálculos viven en signals `computed`.
6. **Los tokens son contrato.** No escribas colores literales en un componente;
   si falta un color, amplía el sistema en `styles.scss`.
7. **Comenta el _por qué_, no el _qué_.** El código ya dice qué hace; los
   comentarios (en español) documentan decisiones no obvias: por qué un
   `rootMargin` negativo, por qué no hay `will-change`, por qué un `!important`
   es intencional.
8. **Formato.** Respeta `.editorconfig` (indent 2, comillas simples) y Prettier
   (`printWidth: 100`). Ejecuta `npx prettier --write .` antes de cerrar un
   cambio.
9. **Cuidado con `backdrop-filter` / `filter` / `transform`.** En un ancestro de
   un `position: fixed` lo convierten en su bloque contenedor y rompen su
   posicionamiento; aísla el efecto en un pseudo-elemento (ver el header).
10. **Respeta el presupuesto de estilos.** `angular.json` avisa a 4 kB por
    componente (`anyComponentStyle`); si te acercas, recorta o simplifica el
    CSS en lugar de subir el límite.

---

## 7. Convenciones de nombres y estilo

- Nombres de archivo en **kebab-case** con sufijo de rol: `hero.ts`, `header.html`,
  `theme.ts`, `portfolio.data.ts`. Los tests llevan `.spec.ts`.
- **Idioma del código:** los identificadores (clases, variables, funciones,
  métodos, clases CSS, claves de datos) van **siempre en inglés**; los
  **comentarios** y los **textos de la página** van en español. La única
  excepción son los `id` de sección/ancla (`sobre-mi`, `experiencia`), que forman
  parte de las URLs y del contenido.
- Clases en **PascalCase** (`ThemeService`, `RevealGroup`); archivos de servicio
  usan el nombre del concepto (`theme.ts` → `ThemeService`).
- Selectores de componente con prefijo `app-` (`app-hero`); directivas con
  atributo (`appReveal`, `[appCountUp]`).
- Signals públicas de solo lectura expuestas como `readonly` + `computed`.
- Prefijo `is` / `has` para booleanos (`isDark`, `isOpen`, `is-visible`).
- Comentarios y textos de la UI **en español** (el sitio es `lang="es"`).

---

## 8. Antes de dar un cambio por terminado

- [ ] El build pasa: `npm run build` (sin errores de `strictTemplates`).
- [ ] Los tests pasan: `npm test`.
- [ ] No se dejaron observers/listeners/timeouts sin limpiar.
- [ ] Se respetaron tokens y no se introdujeron colores/medidas mágicas.
- [ ] Todo contenido nuevo está tipado en `portfolio.models.ts` y en `data/`.
- [ ] Accesibilidad: controles etiquetados, foco visible, texto alternativo.
- [ ] Las animaciones respetan `prefers-reduced-motion` / `data-motion`.
- [ ] El vidrio (`backdrop-filter`) no se aplica a un ancestro de elementos
      `position: fixed`.
- [ ] Las imágenes nuevas están en `public/images/`, comprimidas y en
      kebab-case; el avatar no pasa de ~256 px de lado.
- [ ] El estilo por componente respeta el presupuesto de `angular.json`
      (`anyComponentStyle`: aviso 4 kB / error 8 kB).
- [ ] `npx prettier --write .` aplicado.

---

## 9. Referencias

- `README.md` — guía de personalización de contenido y detalle del sistema de
  diseño, tema y animaciones.
- `src/styles.scss` — tokens, reset, utilidades y mixins `dark-tokens` /
  `reduced-motion`; define `.card` como superficie de vidrio.
- `src/styles/_glass.scss` — mixins `surface` / `backdrop` del glassmorphism.
- `src/app/data/portfolio.data.ts` — todo el contenido editable.
- `src/app/shared/theme.ts` y `motion-mode.ts` — estado global de tema y
  animaciones.

---

## 10. Pendientes conocidos (revisión de diciembre 2026)

**Resueltos (diciembre 2026):** el contenido de `projects` (cuatro proyectos y
pilotos reales de las prácticas, sin métricas ni enlaces inventados),
`experience` (prácticas en Amauta-Tech y Grupo KFC Ecuador) y `education`
(Tecnólogo Superior en Desarrollo de Software · Instituto Superior Tecnológico
de Turismo y Patrimonio «Yavirac» · 2023 — 2026, y certificación Scrum
Foundation) se tomó de `CV_Mateo_Murillo.md`.

Pendientes de contenido (dependen del autor):

1. **`profile.resumeUrl` vacío:** no hay botón de CV.
2. **Avatar sobredimensionado:** `public/images/avatar.webp` (1121×1401,
   117 kB) se muestra a 88 px; conviene recortarlo a 256×256 (~10–20 kB).
3. **Teléfono en formato local (`0963522505`):** usar `+593 96 352 2505` en el
   `href="tel:"` si el sitio se comparte fuera de Ecuador.
4. **SEO social:** faltan `og:image` y `og:url`, y `twitter:card` declara
   `summary_large_image` sin imagen. Requiere URL publicada y una imagen de
   1200×630 en `public/images/`.

Las discrepancias vivas entre documentación y código (prioridad de
`data-motion`, `--reveal-step` duplicado, doble compensación de anclas,
`color-mix()` sin respaldo y listas vacías frente a tests) están detalladas en
la sección «Desajustes conocidos» del `README.md`.

---

## 11. Cambios pendientes (revisión de diciembre 2026)

Hoja de ruta de lo que **falta por cambiar**, ordenada por prioridad. Salvo los
puntos marcados como **resueltos**, nada de esta lista está implementado: no la
leas como descripción del código actual. Al cerrar un punto, muévelo a
«Resuelto» y, si cambia la documentación pública, actualiza también el
`README.md`.

### Alta

1. **Contenido y publicación pendientes.** Depende del autor, no del código:
   `profile.resumeUrl` vacío (no hay botón de CV), avatar sobredimensionado,
   teléfono en formato local y SEO social sin `og:image` / `og:url`. El detalle
   está en §10; no se duplica aquí.

### Media

2. **`--reveal-step` tiene dos dueños.** `RevealGroup` escribe `--reveal-step`
   en cada hijo desde su input (default `90`), así que el token global de
   `styles.scss` (`110ms`) nunca se aplica y la tabla del `README.md` documenta
   un valor muerto. **Cambio:** elegir una sola fuente. Propuesta: `RevealGroup`
   como dueño (90 ms) y eliminar `--reveal-step` de `:root` y de la tabla del
   `README.md`; la alternativa es subir el default del input a `110` y dejar el
   token. No mantener los dos.
3. **Doble compensación de anclas.** El `scroll-padding-top` de `html` reserva la
   altura del header más 1rem, y `.section` añade además su propio
   `scroll-margin-top` con la altura del header. Se suman (~68 + 16 + 68 px) y el
   destino del ancla queda más abajo de lo necesario. **Cambio:** quitar
   `scroll-margin-top` de `.section`; el `scroll-padding-top` de `html` ya cubre
   todos los anclajes, incluido `#inicio`.
4. **`color-mix()` sin respaldo.** Casi todos los tokens de vidrio y del fondo
   ambiental usan `color-mix`; en motores que no lo soportan la superficie queda
   transparente. Hay respaldo para `backdrop-filter`, no para `color-mix`.
   **Cambio:** declarar un valor `rgba()` estático antes de cada `color-mix` en
   `:root` y `dark-tokens` (la segunda declaración gana donde hay soporte) o un
   bloque `@supports not (color: color-mix(in srgb, #000 50%, transparent))`.
5. **Tests que contradicen la guía.** `portfolio.data.spec.ts` exige `projects`
   y `experience` no vacíos aunque §10 y el `README.md` contemplan vaciarlos; en
   `app.spec.ts`, el test de escalonado espera `--reveal-index === index` y falla
   si un grupo supera `revealMaxIndex` (8). **Cambio:** decidir la regla (¿se
   permite vaciar `projects` / `experience`?) y alinear test o documentación;
   comparar el índice con `Math.min(index, 8)`.
6. **Cobertura de las piezas con más DOM.** El menú móvil ya tiene
   `header.spec.ts`; faltan specs de `Reveal` y `RevealGroup`. **Cambio:** añadir
   tests de comportamiento: dirección y retraso aplicados, revelado al entrar en
   viewport, limpieza del observer al destruir y `revealMaxIndex`.

### Baja

7. **Dependencias sin uso.** `@angular/forms` y `@angular/router` están en
   `package.json` sin ningún import en `src/`. **Cambio:**
   `npm uninstall @angular/forms @angular/router` y comprobar build y tests; si
   más adelante se añaden rutas o formularios, se reincorporan.
8. **Proyecto destacado en una sola columna.** `.project--featured` usa
   `grid-column: 1 / -1`. Hoy hay un solo proyecto con `highlight: true`; en
   una columna la tarjeta ocupa todo el ancho (es esperable). Revisar solo si
   cambia el número de destacados o la grilla.
9. **Listener de scroll del header sin `rAF`.** Hoy solo distingue dos estados
   (`scrollY > 8`), así que el coste es bajo; si el header empieza a depender de
   la posición exacta, envolverlo en `requestAnimationFrame`.
10. **Avatar sobredimensionado.** `public/images/avatar.webp` tiene 1121×1401 px
    y 117 kB para mostrarse a 88 px (176 px en 2×). **Cambio:** recortar a
    cuadrado 256×256 y exportar WebP (~80 de calidad), lo que debería dejarlo en
    ~10–20 kB y aligerar la página; conservar el original fuera del build si se
    quiere reencuadrar más adelante.

### Resuelto

11. **Menú móvil: `no-scroll` huérfano al ampliar la ventana.** `Header` cierra
    ahora el menú cuando el viewport cruza a escritorio (`watchMedia` sobre
    `(min-width: 861px)`, sin `resize`), así que `no-scroll` e `inert` se
    liberan aunque el panel desaparezca por CSS.
12. **Menú móvil: foco y fondo inerte.** Al abrir, el foco entra en el primer
    enlace; `#contenido` y `app-footer` quedan `inert`; al cerrar con `Escape`
    o al navegar, el foco vuelve al botón. Cubierto por `header.spec.ts`.
13. **Interruptor fantasma de animaciones.** `MotionService` conservaba
    `toggle()`, `isFull`, `icon`, `toggleLabel` y la clave `portafolio:motion`
    sin ningún control que los usara; el script inline leía esa clave y una
    preferencia antigua podía contradecir al sistema. Se eliminaron junto con
    los iconos `motion` / `motionOff`: el servicio solo refleja
    `prefers-reduced-motion`.
14. **Corte del fondo en móviles.** La capa fija `body::before` se amplió con
    `inset: 0 -150px -150px 0` y degradados en `vw`/`vh` para que el fondo no
    deje una franja en el borde derecho cuando el viewport móvil cambia de
    tamaño (ver §4, Glassmorphism).

### Última verificación (18 de diciembre de 2026)

- `npm run build`: 2,28 s de generación; bundle inicial 196,57 kB (53,88 kB
  transferidos), CSS global 11,42 kB (2,58 kB transferidos).
- `npm test -- --watch=false`: 7 archivos, 38 tests en verde.
- Fondo móvil: Chrome headless a 320/360/390/414 px sin desbordamiento
  horizontal (`scrollWidth` = ancho del viewport). No se probó en un móvil
  real; si el corte reaparece en un dispositivo concreto, revisar con
  DevTools remoto.
- Carga de laboratorio (Chrome headless, 3G rápida 1,6 Mbps/150 ms y CPU 4×,
  servidor local sin compresión): FCP 1,78 s, LCP 2,06 s, CLS 0. Son datos de
  laboratorio, no de campo; la compresión del hosting real debería mejorarlos.

Criterio de cierre para cualquier punto de esta lista: `npm run build`,
`npm test` y `npx prettier --write .` en verde, más la comprobación manual
indicada cuando el cambio sea visual o de teclado.
