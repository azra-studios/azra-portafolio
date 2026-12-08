import type { L, LList } from './types'

export type AreaId = 'fullstack' | 'frontend' | 'backend' | 'ux'

export type Area = {
  id: AreaId
  number: string
  title: L
  /** Microetiqueta editorial (estilo "JF / CODE"). */
  tag: string
  tagline: L
  description: L
  /** Tecnologías (ids de technologies.ts), se muestran con su icono. */
  techs: string[]
  /** Prácticas y habilidades no ligadas a una tecnología concreta. */
  practices: LList
}

export const areas: Area[] = [
  {
    id: 'fullstack',
    number: '01',
    title: { es: 'Full Stack Development', en: 'Full Stack Development' },
    tag: 'AZRA / SYSTEM',
    tagline: { es: 'De la interfaz a la infraestructura', en: 'From interface to infrastructure' },
    description: {
      es: 'Productos completos: modelo de datos, API, interfaz y despliegue, con una sola visión de principio a fin.',
      en: 'Complete products: data model, API, interface and deployment, with a single end-to-end vision.',
    },
    techs: ['react', 'typescript', 'node', 'express', 'postgresql', 'supabase', 'docker', 'render', 'cloudflare', 'aws'],
    practices: { es: ['Arquitectura de punta a punta', 'Autenticación y roles', 'Recolección y análisis de datos', 'Despliegue continuo'], en: ['End-to-end architecture', 'Authentication & roles', 'Data collection & analysis', 'Continuous deployment'] },
  },
  {
    id: 'frontend',
    number: '02',
    title: { es: 'Frontend & Creative Development', en: 'Frontend & Creative Development' },
    tag: 'AZRA / MOTION',
    tagline: { es: 'Interfaces con carácter', en: 'Interfaces with character' },
    description: {
      es: 'Interfaces rápidas y accesibles donde el movimiento y la tipografía comunican, no decoran.',
      en: 'Fast, accessible interfaces where motion and typography communicate instead of decorating.',
    },
    techs: ['react', 'typescript', 'javascript', 'vite', 'tailwind', 'html5', 'css3'],
    practices: { es: ['Animación con Motion y GSAP', 'SVG y Canvas', 'Diseño responsivo', 'Accesibilidad'], en: ['Animation with Motion & GSAP', 'SVG & Canvas', 'Responsive design', 'Accessibility'] },
  },
  {
    id: 'backend',
    number: '03',
    title: { es: 'Backend & SaaS Development', en: 'Backend & SaaS Development' },
    tag: 'AZRA / DATA',
    tagline: { es: 'Lógica que escala', en: 'Logic that scales' },
    description: {
      es: 'APIs, bases de datos y arquitectura modular para plataformas que necesitan crecer por partes.',
      en: 'APIs, databases and modular architecture for platforms that need to grow piece by piece.',
    },
    techs: ['node', 'express', 'python', 'php', 'postgresql', 'sql', 'supabase', 'rest'],
    practices: { es: ['Arquitectura modular', 'Modelado de datos', 'Automatización de procesos', 'Integración de IA'], en: ['Modular architecture', 'Data modeling', 'Process automation', 'AI integration'] },
  },
  {
    id: 'ux',
    number: '04',
    title: { es: 'UX/UI & Digital Experiences', en: 'UX/UI & Digital Experiences' },
    tag: 'AZRA / INTERFACE',
    tagline: { es: 'Interacciones que se entienden', en: 'Interactions that make sense' },
    description: {
      es: 'Flujos, jerarquía visual y prototipos en Figma antes de escribir la primera línea de código.',
      en: 'Flows, visual hierarchy and Figma prototypes before writing the first line of code.',
    },
    techs: ['figma'],
    practices: { es: ['Arquitectura de información', 'Flujos de usuario', 'Prototipado', 'Sistemas de diseño', 'Dirección visual'], en: ['Information architecture', 'User flows', 'Prototyping', 'Design systems', 'Visual direction'] },
  },
]
