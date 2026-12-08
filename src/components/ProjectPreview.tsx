import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, RotateCw } from 'lucide-react'
import { buildPreviewUrl, PREVIEW_TIMEOUT_MS, type PreviewOptions } from '../config/preview'
import { useLanguage } from '../hooks/useLanguage'

type Status = 'idle' | 'loading' | 'loaded' | 'error'

type Props = {
  url: string
  name: string
  domain?: string
  className?: string
  /** Mostrar botón "Visitar el sitio" superpuesto. */
  showVisit?: boolean
  /** Uso decorativo (mosaico): sin enlaces enfocables y oculto a lectores de pantalla. */
  decorative?: boolean
  /** Cargar de inmediato, sin esperar a que entre en pantalla. */
  eager?: boolean
  options?: PreviewOptions
  tone?: 'dark' | 'light'
}

/**
 * Previsualización automática de la página inicial de un sitio a partir de su URL.
 * - Carga diferida con IntersectionObserver + `loading="lazy"`.
 * - Skeleton mientras se genera la captura.
 * - Tiempo de espera y manejo de errores con fallback editorial y reintento.
 * - No usa iframes ni claves privadas; el proveedor se configura en src/config/preview.ts.
 */
export function ProjectPreview({ url, name, domain, className = '', showVisit = false, decorative = false, eager = false, options, tone = 'dark' }: Props) {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(eager)
  const [status, setStatus] = useState<Status>('idle')
  const [attempt, setAttempt] = useState(0)

  // Diferir hasta que el contenedor esté cerca del viewport
  useEffect(() => {
    if (visible || !ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [visible])

  useEffect(() => {
    if (visible) setStatus((s) => (s === 'loaded' ? s : 'loading'))
  }, [visible, attempt])

  // Tiempo de espera
  useEffect(() => {
    if (status !== 'loading') return
    const timer = window.setTimeout(() => setStatus((s) => (s === 'loading' ? 'error' : s)), PREVIEW_TIMEOUT_MS)
    return () => window.clearTimeout(timer)
  }, [status, attempt])

  const src = buildPreviewUrl(url, options)
  const label = domain ?? url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const surface = tone === 'dark' ? 'bg-ink-2 text-paper' : 'bg-paper-2 text-ink'

  return (
    <div ref={ref} className={`relative overflow-hidden ${surface} ${className}`} aria-hidden={decorative || undefined}>
      {/* Skeleton */}
      {(status === 'idle' || status === 'loading') && (
        <div className="skeleton-scan absolute inset-0 overflow-hidden" role={decorative ? undefined : 'status'}>
          <div className="absolute inset-x-[6%] top-[8%] h-[5%] bg-current opacity-[0.06]" />
          <div className="absolute left-[6%] top-[24%] h-[14%] w-[55%] bg-current opacity-[0.06]" />
          <div className="absolute left-[6%] top-[42%] h-[4%] w-[38%] bg-current opacity-[0.06]" />
          <div className="absolute inset-x-[6%] bottom-[8%] top-[54%] bg-current opacity-[0.04]" />
          {!decorative && (
            <span className="eyebrow absolute bottom-3 left-4 opacity-60">
              {t.preview.loading} — {label}
            </span>
          )}
        </div>
      )}

      {visible && status !== 'error' && (
        <img
          key={attempt}
          src={src}
          alt={decorative ? '' : `${t.preview.alt} ${name}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          width={options?.width ?? 1200}
          height={options?.height ?? 750}
          onLoad={(e) => {
            // Algunos proveedores devuelven un píxel vacío cuando fallan
            const img = e.currentTarget
            setStatus(img.naturalWidth > 10 ? 'loaded' : 'error')
          }}
          onError={() => setStatus('error')}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {/* Fallback editorial */}
      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col justify-between p-[6%]">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <span className="eyebrow relative opacity-60">{label}</span>
          <div className="relative">
            <p className="font-display text-[clamp(1.5rem,4vw,3.5rem)] font-bold leading-[0.9] tracking-tight">{name}</p>
            {!decorative && (
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-xs opacity-60">{t.preview.errorTitle}</p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('loading')
                    setAttempt((a) => a + 1)
                  }}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest underline-offset-4 hover:underline"
                >
                  <RotateCw size={12} aria-hidden /> {t.preview.retry}
                </button>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-signal underline-offset-4 hover:underline"
                >
                  {t.preview.visit} <ArrowUpRight size={12} aria-hidden />
                  <span className="sr-only"> ({t.a11y.external})</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {showVisit && !decorative && status === 'loaded' && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-ink/85 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-paper backdrop-blur-sm transition-colors hover:bg-signal"
        >
          {t.preview.visit} <ArrowUpRight size={13} aria-hidden />
          <span className="sr-only"> ({t.a11y.external})</span>
        </a>
      )}
    </div>
  )
}
