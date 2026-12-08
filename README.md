# AZRA — Portafolio de Saúl Eduardo Calderón Bojórquez

> La ingeniería detrás de la experiencia. Diseño con intención. Desarrollo con propósito.

Portafolio profesional de **AZRA** (Full Stack Web Developer). Sitio 100 % estático construido con
React, Vite, TypeScript, Tailwind CSS v4, Motion, GSAP + ScrollTrigger y Lenis. Listo para
desplegarse como **Static Site en Render**.

---

## Inicio rápido

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera /dist
npm run preview   # sirve /dist localmente
```

Requiere Node.js 20 o superior.

---

## Antes de publicar: datos pendientes

No se inventó ningún dato. Todo lo que falta está en `null` y:

- en **desarrollo** aparece con una etiqueta roja **“Pendiente”** y se lista en la consola del navegador;
- en **producción** se oculta (sin enlaces rotos ni datos falsos).

| Qué | Dónde |
| --- | --- |
| Correo y redes (LinkedIn, GitHub, Instagram, TikTok, YouTube) | `src/config/site.ts` → `contact` |
| Disponibilidad (empleo / freelance) | `src/config/site.ts` → `site.availability` |
| CV en PDF (se abre en el visor y se descarga desde ahí) | `public/documents/CV-Saul-Calderon.pdf` |
| (Opcional) Más tecnologías por proyecto — p. ej. las de tu CV — como ids en `stack` | `src/data/projects.ts` · `src/data/technologies.ts` |
| Experiencia (puesto, periodo y actividades) | `src/data/experience.ts` |
| URL pública (Open Graph, canonical, sitemap, robots) | `.env` → `VITE_SITE_URL` |

> Si `contact.email` está vacío y no hay `VITE_FORM_ENDPOINT`, el formulario se muestra deshabilitado
> con un aviso: nunca simula un envío.

---

## Estructura

```
public/
  images/            foto del hero, projects/ (capturas), logos/ (logotipos de proyectos)
  brand/             isotipo AZRA en SVG
  documents/         CV en PDF
  favicon.svg, og-image.png, iconos
src/
  config/            site.ts (identidad, contacto, disponibilidad) · preview.ts (proveedor de capturas)
  data/              projects (capturas, logos, stack), technologies, experience, services, areas · i18n/
  hooks/             idioma, preferencias de movimiento, Lenis, parallax, caso de estudio, contacto
  components/        AzraMark, TechList, ScreenGallery, CaseStudy, ProjectLogo, Marquee, MagneticButton…
  sections/          Hero, Projects, Archive, Stack, Areas, Services, About, Contact
  styles/            index.css (tokens de diseño, utilidades, keyframes)
```

### Textos e idiomas

- Textos de interfaz: `src/data/i18n/es.ts` (fuente) y `src/data/i18n/en.ts`. TypeScript obliga a
  que ambos diccionarios tengan exactamente las mismas claves.
- Textos de contenido (proyectos, servicios, áreas): cada campo es `{ es, en }` dentro de `src/data`.
- El idioma se elige por `?lang=es|en`, después por la preferencia guardada y, por último, por el idioma del navegador.

---

## Capturas de los proyectos

Cada proyecto usa **capturas estáticas** en `public/images/projects/` (versión completa `.webp`
y miniatura `-sm.webp`). Se usan en el visor de proyectos, el archivo de pantallas y el caso de
estudio. Se eligieron capturas propias en lugar de generarlas al vuelo porque los sitios alojados
en planes gratuitos de Render se "duermen" y el servicio de capturas fotografiaba la pantalla de carga.

Para añadir o cambiar una pantalla:

1. Guarda la captura (idealmente ~1900 × 900 px) como `public/images/projects/<proyecto>-<pantalla>.webp`
   y una miniatura de 800 px de ancho como `<proyecto>-<pantalla>-sm.webp`.
2. Agrégala al arreglo `images` del proyecto en `src/data/projects.ts` con `shot('<archivo>', pie, alt)`.

Los logotipos de cada proyecto están en `public/images/logos/`.

> El componente `ProjectPreview` (capturas automáticas por URL, proveedor en `src/config/preview.ts`)
> se conserva como respaldo: solo se usa si un proyecto no tiene `images`.

## Tecnologías con icono

Todas las menciones de tecnologías (proyectos, áreas, servicios, stack y ticker del hero) se
desglosan con su logotipo mediante `TechList`. Los proyectos, áreas y servicios guardan **ids**
de `src/data/technologies.ts` (`'react'`, `'node'`, `'supabase'`…).

## Identidad

- Isotipo AZRA vectorizado desde el archivo original: `src/components/AzraMark.tsx`
  (usa `currentColor`) y `public/brand/azra-mark.svg`.
- Favicon e íconos (`public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`)
  y `public/og-image.png` generados con el isotipo.

## Formulario de contacto

Sin backend propio. Dos modos:

1. **mailto (por defecto):** abre el cliente de correo del visitante con asunto y mensaje listos.
   Requiere `contact.email`.
2. **Servicio externo:** define `VITE_FORM_ENDPOINT` (Formspree, Getform, Basin…) en `.env` o en las
   variables de entorno de Render. El mensaje de éxito solo aparece si el servicio responde `2xx`.

Los botones “Hablemos” de cada servicio preseleccionan ese servicio en el formulario.

---

## Visor de CV

Los botones "Ver CV" abren `src/components/CvViewer.tsx`: una ventana emergente con el estilo del
sitio que renderiza el PDF con pdf.js (cargado solo al abrir el visor). Incluye miniaturas,
navegación por páginas, zoom (también con Ctrl + / Ctrl −), ajuste al ancho, abrir en pestaña
nueva y descarga. Para cambiar el CV, reemplaza `public/documents/CV-Saul-Calderon.pdf`; el nombre
de descarga se define en `site.cvFileName`.

## Scrollbars

Todas las barras de scroll son una línea roja de 6 px, sin flechas, invisibles hasta que se hace
scroll o el cursor se acerca al borde (`src/hooks/useScrollbarReveal.ts` + estilos en
`src/styles/index.css`).

## Accesibilidad y movimiento

- `prefers-reduced-motion` desactiva Lenis, parallax, marquees, autoplay y animaciones de entrada.
- Botón global de pausa en la navegación para detener todo el movimiento continuo.
- Los marquees se detienen al pasar el cursor o al enfocar con teclado.
- Carrusel con teclado (← → Inicio Fin), gestos táctiles, región `aria-live` y pausa manual.
  El autoplay se detiene fuera de pantalla.
- Diálogos con trampa de foco, `Escape`, bloqueo de scroll y devolución del foco.
- Enlace “Saltar al contenido”, HTML semántico, textos alternativos y contraste AA en texto pequeño.
- La fotografía del hero se muestra en escala de grises por CSS y recupera el color al pasar el
  cursor; el archivo original no se modifica (quita `grayscale` en `src/sections/Hero.tsx` si prefieres color).

---

## Despliegue en Render (Static Site)

### Opción A — Panel de Render

1. Sube el repositorio a GitHub.
2. En Render: **New → Static Site** y conecta el repositorio.
3. Configuración:
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `dist`
   - **Start Command:** no se requiere.
4. Variables de entorno (opcional): `VITE_SITE_URL` con tu dominio final y `VITE_FORM_ENDPOINT`.

### Opción B — Blueprint

El archivo `render.yaml` ya define el servicio estático, la versión de Node, cabeceras de caché
para `/assets/*` y `VITE_SITE_URL`. En Render: **New → Blueprint** y selecciona el repositorio.

### Rutas

El sitio es de una sola página con anclas, así que **no necesita rewrites**. Si en el futuro
añades React Router, agrega en Render una regla **Rewrite** `/*` → `/index.html`
(o descomenta el bloque `routes` de `render.yaml`).

`sitemap.xml` y `robots.txt` se generan durante el build con el valor de `VITE_SITE_URL`.

---

## Créditos de recursos

- Logotipos de tecnologías: [Simple Icons](https://simpleicons.org) (CC0). VS Code, CapCut,
  ChatGPT, Codex y AWS no están en Simple Icons; se muestran con un monograma tipográfico.
- Logotipo tipográfico "Azra Studios": Germania One.
- Tipografías: Archivo (eje de anchura, titulares condensados), Inter y JetBrains Mono vía Fontsource (autoalojadas).
- Iconografía funcional: Lucide.

© AZRA — Saúl Eduardo Calderón Bojórquez.
