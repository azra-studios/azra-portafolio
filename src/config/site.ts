/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN CENTRAL DE AZRA
 *  Edita aquí tus datos de contacto, enlaces y disponibilidad.
 *
 *  Cualquier valor en `null` se considera PENDIENTE:
 *   - En desarrollo (`npm run dev`) se muestra una etiqueta roja
 *     "Pendiente" y se lista en la consola del navegador.
 *   - En producción el enlace correspondiente se oculta, para no
 *     publicar datos falsos ni enlaces rotos.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  brand: 'AZRA',
  name: 'Saúl Eduardo Calderón Bojórquez',
  shortName: 'Saúl Calderón',
  role: 'Full Stack Web Developer',
  location: {
    city: 'Ciudad de México',
    country: 'MX',
    /** Coordenadas decorativas que se muestran en el hero. */
    coordinates: '19.4326° N — 99.1332° W',
  },
  /** URL pública. Se lee de VITE_SITE_URL (.env). */
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ?? '',

  availability: {
    /** Abierto a contratación (empleo). */
    hiring: true,
    /** Abierto a proyectos freelance. */
    freelance: true,
  },

  /** CV que se previsualiza en el visor (y se puede descargar desde ahí). */
  cv: '/documents/CV-Saul-Calderon.pdf',
  cvFileName: 'Saul_Calderon_CV.pdf',
} as const

/**
 * Datos de contacto y redes. Un valor en `null` se oculta en producción.
 */
export const contact: {
  email: string | null
  linkedin: string | null
  github: string | null
  instagram: string | null
  tiktok: string | null
  youtube: string | null
} = {
  email: 'soyazra5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saul-eduardo-calderon-bojorquez-a9a436368/',
  github: 'https://github.com/J155U5',
  instagram: 'https://www.instagram.com/soyazra_',
  tiktok: 'https://www.tiktok.com/@soyazra_',
  youtube: 'https://www.youtube.com/@SoyAzra',
}

/**
 * Endpoint opcional de un servicio externo de formularios (Formspree, Getform, Basin…).
 * Se define en .env como VITE_FORM_ENDPOINT. Si está vacío, el formulario usa mailto:.
 */
export const formEndpoint = ((import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '').trim() || null

/** Lista de pendientes visible en desarrollo. */
export function pendingConfig(): string[] {
  const pending: string[] = []
  ;(Object.keys(contact) as (keyof typeof contact)[]).forEach((key) => {
    if (!contact[key]) pending.push(`contact.${key} (src/config/site.ts)`)
  })
  return pending
}
