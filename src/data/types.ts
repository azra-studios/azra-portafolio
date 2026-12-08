export type Lang = 'es' | 'en'

/** Texto traducido. */
export type L = Record<Lang, string>

/** Lista de textos traducidos. */
export type LList = Record<Lang, string[]>

export type ProjectStatus = 'live' | 'in-development'

export type ProjectImage = {
  src: string
  /** Versión ligera para miniaturas. */
  thumb?: string
  alt: L
  caption?: L
}

export type Project = {
  id: string
  name: string
  /** Logotipo del proyecto (ruta en /public). */
  logo: string
  url: string
  /** Dominio mostrado en la interfaz. */
  domain: string
  status: ProjectStatus
  category: L
  /** Una línea para tarjetas y carrusel. */
  summary: L
  description: L
  /** Objetivo del proyecto. `null` = pendiente de completar. */
  goal: L | null
  /** Tu participación. `null` = pendiente de completar. */
  role: L | null
  /** Solo tecnologías confirmadas (ids de src/data/technologies.ts). Lista vacía = pendiente. */
  stack: string[]
  /** Funcionalidades confirmadas. `null` = pendiente de completar. */
  features: LList | null
  /**
   * Capturas estáticas del proyecto (la primera es la portada).
   * Si se omite, se genera una previsualización automática a partir de `url`
   * (ver src/config/preview.ts). Se recomiendan capturas propias: los sitios
   * alojados en planes gratuitos pueden estar "dormidos" al generar la captura.
   */
  images?: ProjectImage[]
  /** Área profesional relacionada (ids de src/data/areas.ts). */
  areas: string[]
}

export type Technology = {
  id: string
  name: string
  group: 'frontend' | 'backend' | 'infra' | 'design' | 'ai'
}

export type Experience = {
  id: string
  company: string
  /** `null` = pendiente de completar. Nunca se inventa. */
  role: L | null
  period: L | null
  location: string | null
  /** Actividades y logros (viñetas). */
  highlights: LList | null
}
