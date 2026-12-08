import type { L, LList } from './types'

export type ServiceIllustration = 'web' | 'saas' | 'ux' | 'automation' | 'api' | 'content'

export type Service = {
  id: string
  number: string
  title: L
  description: L
  tags: LList
  /** Tecnologías asociadas (ids de technologies.ts), se muestran con su icono. */
  techs: string[]
  illustration: ServiceIllustration
  /** `primary` = desarrollo de software (más protagonismo); `secondary` = complementario. */
  weight: 'primary' | 'secondary'
}

export const services: Service[] = [
  {
    id: 'web',
    number: '01',
    title: { es: 'Desarrollo web', en: 'Web development' },
    description: {
      es: 'Sitios y aplicaciones web rápidos, accesibles y con una identidad visual clara, construidos con React y TypeScript.',
      en: 'Fast, accessible websites and web apps with a clear visual identity, built with React and TypeScript.',
    },
    tags: { es: ['Sitios a medida', 'Landings', 'Sitios editoriales'], en: ['Custom websites', 'Landing pages', 'Editorial sites'] },
    techs: ['react', 'typescript', 'vite', 'tailwind'],
    illustration: 'web',
    weight: 'primary',
  },
  {
    id: 'saas',
    number: '02',
    title: { es: 'Aplicaciones y plataformas SaaS', en: 'Apps & SaaS platforms' },
    description: {
      es: 'Plataformas con autenticación, roles, módulos y paneles de control, pensadas para crecer con el negocio.',
      en: 'Platforms with authentication, roles, modules and dashboards, designed to grow with the business.',
    },
    tags: { es: ['Multiusuario', 'Paneles', 'Arquitectura modular'], en: ['Multi-user', 'Dashboards', 'Modular architecture'] },
    techs: ['react', 'node', 'postgresql', 'supabase'],
    illustration: 'saas',
    weight: 'primary',
  },
  {
    id: 'ux',
    number: '03',
    title: { es: 'Diseño UX/UI', en: 'UX/UI design' },
    description: {
      es: 'Flujos, wireframes e interfaces en Figma que después se convierten en código sin perder intención.',
      en: 'Flows, wireframes and interfaces in Figma that later become code without losing intent.',
    },
    tags: { es: ['Flujos de usuario', 'Prototipos', 'Sistemas de diseño'], en: ['User flows', 'Prototypes', 'Design systems'] },
    techs: ['figma'],
    illustration: 'ux',
    weight: 'primary',
  },
  {
    id: 'automation',
    number: '04',
    title: { es: 'Automatización e integración de sistemas', en: 'Automation & systems integration' },
    description: {
      es: 'Procesos manuales y hojas de cálculo convertidos en flujos automáticos; integración de servicios e inteligencia artificial.',
      en: 'Manual processes and spreadsheets turned into automated flows; integration of services and artificial intelligence.',
    },
    tags: { es: ['Flujos automáticos', 'Integraciones', 'IA aplicada'], en: ['Automated flows', 'Integrations', 'Applied AI'] },
    techs: ['python', 'node', 'claude', 'chatgpt'],
    illustration: 'automation',
    weight: 'primary',
  },
  {
    id: 'api',
    number: '05',
    title: { es: 'APIs y bases de datos', en: 'APIs & databases' },
    description: {
      es: 'APIs REST con Node.js y modelos de datos en PostgreSQL y Supabase, documentados y listos para integrarse.',
      en: 'REST APIs with Node.js and data models on PostgreSQL and Supabase, documented and ready to integrate.',
    },
    tags: { es: ['Modelado de datos', 'Documentación', 'Integraciones'], en: ['Data modeling', 'Documentation', 'Integrations'] },
    techs: ['rest', 'node', 'express', 'postgresql', 'supabase'],
    illustration: 'api',
    weight: 'primary',
  },
  {
    id: 'content',
    number: '06',
    title: { es: 'Producción de contenido digital', en: 'Digital content production' },
    description: {
      es: 'Edición de video y piezas visuales para acompañar el lanzamiento de un producto digital.',
      en: 'Video editing and visual assets to support the launch of a digital product.',
    },
    tags: { es: ['Edición de video', 'Piezas para redes'], en: ['Video editing', 'Social assets'] },
    techs: ['davinci', 'capcut', 'figma'],
    illustration: 'content',
    weight: 'secondary',
  },
]
