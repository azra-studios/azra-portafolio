/**
 * Proveedor de capturas automáticas de sitios web.
 *
 * Todas las previsualizaciones (`ProjectPreview`, mosaico, cover flow) construyen
 * su URL con `buildPreviewUrl`. Para cambiar de servicio basta con modificar
 * `ACTIVE_PROVIDER` o añadir uno nuevo a `providers`.
 *
 * Ninguno de estos proveedores requiere claves privadas en el frontend.
 * Las capturas se renuevan según la política de caché de cada servicio.
 */

export type PreviewOptions = {
  /** Ancho del viewport capturado / imagen resultante. */
  width?: number
  /** Alto del recorte (desde la parte superior de la página). */
  height?: number
}

type Provider = {
  label: string
  build: (url: string, opts: Required<PreviewOptions>) => string
}

export const providers = {
  /** https://www.thum.io — capturas gratuitas sin clave para uso moderado. */
  thumio: {
    label: 'Thum.io',
    build: (url, { width, height }) =>
      `https://image.thum.io/get/width/${width}/crop/${height}/noanimate/${url}`,
  },
  /** WordPress mShots — gratuito, la primera petición puede devolver un placeholder mientras se genera. */
  mshots: {
    label: 'WordPress mShots',
    build: (url, { width, height }) =>
      `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=${width}&h=${height}`,
  },
  /** Microlink — plan gratuito con límite diario. */
  microlink: {
    label: 'Microlink',
    build: (url, { width, height }) =>
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=${width}&viewport.height=${height}`,
  },
} satisfies Record<string, Provider>

export type ProviderId = keyof typeof providers

/** Cambia aquí el proveedor activo. */
export const ACTIVE_PROVIDER: ProviderId = 'thumio'

/** Tiempo máximo de espera antes de mostrar el fallback editorial (ms). */
export const PREVIEW_TIMEOUT_MS = 18000

/** Tamaño por defecto: mismo valor en todo el sitio para aprovechar la caché del navegador. */
export const DEFAULT_PREVIEW: Required<PreviewOptions> = { width: 1200, height: 750 }

export function buildPreviewUrl(url: string, opts: PreviewOptions = {}): string {
  const merged = { ...DEFAULT_PREVIEW, ...opts }
  return providers[ACTIVE_PROVIDER].build(url, merged)
}
