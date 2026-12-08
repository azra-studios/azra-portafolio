import { useCallback, useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Maximize, Minus, Plus, X } from 'lucide-react'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { Modal } from './Modal'

const ZOOM_STEPS = [0.5, 0.67, 0.8, 1, 1.25, 1.5, 1.75, 2, 2.5, 3]

/** Carga pdf.js de forma diferida (solo al abrir el visor). */
async function loadPdf(url: string): Promise<PDFDocumentProxy> {
  const pdfjs = await import('pdfjs-dist')
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl
  return pdfjs.getDocument({ url }).promise
}

type PageProps = {
  doc: PDFDocumentProxy
  number: number
  scale: number
  base: { w: number; h: number }
}

/** Una página del PDF dibujada en canvas a la resolución de la pantalla. */
function PdfPage({ doc, number, scale, base }: PageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    let task: RenderTask | null = null
    let cancelled = false
    setDrawn(false)
    // Pequeño retraso para no redibujar en cada paso de un zoom rápido
    const timer = window.setTimeout(async () => {
      const page = await doc.getPage(number)
      if (cancelled || !canvasRef.current) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      const viewport = page.getViewport({ scale: scale * dpr })
      const canvas = canvasRef.current
      canvas.width = Math.floor(viewport.width)
      canvas.height = Math.floor(viewport.height)
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      task = page.render({ canvas, canvasContext: ctx, viewport })
      try {
        await task.promise
        if (!cancelled) setDrawn(true)
      } catch {
        /* render cancelado */
      }
    }, 60)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      task?.cancel()
    }
  }, [doc, number, scale])

  return (
    <div className="relative bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]" style={{ width: base.w * scale, height: base.h * scale }}>
      {!drawn && <div className="skeleton-scan absolute inset-0 overflow-hidden bg-paper-2" aria-hidden="true" />}
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

type Props = { open: boolean; onClose: () => void }

/**
 * Visor de CV en ventana emergente (al estilo de una vista previa de documentos):
 * páginas, miniaturas, zoom, ajuste al ancho, descarga y apertura en pestaña nueva.
 */
export default function CvViewer({ open, onClose }: Props) {
  const { t } = useLanguage()
  const v = t.cvViewer
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [base, setBase] = useState({ w: 612, h: 792 })
  const [zoom, setZoom] = useState<number | null>(null) // null = ajustar al ancho
  const [fit, setFit] = useState(1)
  const [page, setPage] = useState(1)
  const scrollRef = useRef<HTMLDivElement>(null)
  const pageRefs = useRef<(HTMLDivElement | null)[]>([])

  // Carga del documento
  useEffect(() => {
    if (!open || doc) return
    let alive = true
    setStatus('loading')
    loadPdf(site.cv)
      .then(async (d) => {
        if (!alive) return
        const first = await d.getPage(1)
        const vp = first.getViewport({ scale: 1 })
        setBase({ w: vp.width, h: vp.height })
        setDoc(d)
        setStatus('ready')
      })
      .catch(() => alive && setStatus('error'))
    return () => {
      alive = false
    }
  }, [open, doc])

  // Escala "ajustar al ancho" según el espacio disponible
  useEffect(() => {
    const el = scrollRef.current
    if (!el || status !== 'ready') return
    const ro = new ResizeObserver(() => {
      const available = el.clientWidth - (window.innerWidth < 768 ? 24 : 96)
      setFit(Math.max(0.35, Math.min(available / base.w, 1.6)))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [status, base.w])

  const scale = zoom ?? fit
  const total = doc?.numPages ?? 0

  // Página actual según el scroll
  useEffect(() => {
    if (!doc || !scrollRef.current) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setPage(Number((visible.target as HTMLElement).dataset.page))
      },
      { root: scrollRef.current, threshold: [0.25, 0.5, 0.75] },
    )
    pageRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [doc, scale])

  const goTo = useCallback((n: number) => {
    const target = pageRefs.current[n - 1]
    if (target && scrollRef.current) scrollRef.current.scrollTo({ top: target.offsetTop - 24, behavior: 'smooth' })
  }, [])

  const zoomBy = useCallback(
    (dir: 1 | -1) => {
      const current = zoom ?? fit
      const next = dir > 0 ? ZOOM_STEPS.find((z) => z > current + 0.01) : [...ZOOM_STEPS].reverse().find((z) => z < current - 0.01)
      if (next) setZoom(next)
    },
    [zoom, fit],
  )

  // Atajos de teclado
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')) {
        e.preventDefault()
        zoomBy(1)
      } else if ((e.ctrlKey || e.metaKey) && e.key === '-') {
        e.preventDefault()
        zoomBy(-1)
      } else if (e.key === 'PageDown') {
        e.preventDefault()
        goTo(Math.min(total, page + 1))
      } else if (e.key === 'PageUp') {
        e.preventDefault()
        goTo(Math.max(1, page - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, zoomBy, goTo, page, total])

  const btn = 'flex h-9 w-9 shrink-0 items-center justify-center border border-paper/15 text-paper/80 transition-colors hover:border-paper hover:text-paper disabled:opacity-30 disabled:hover:border-paper/15'

  return (
    <Modal open={open} onClose={onClose} labelledBy="cv-viewer-title" variant="viewer">
      {/* Barra de herramientas */}
      <div className="flex shrink-0 items-center gap-3 border-b border-paper/10 bg-ink px-3 py-2.5 md:px-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-signal text-paper" aria-hidden="true">
            <FileText size={16} />
          </span>
          <div className="min-w-0">
            <h2 id="cv-viewer-title" className="truncate text-[14px] font-medium">
              {site.cvFileName}
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
              {v.title} · PDF{total ? ` · ${total} ${v.pages.toLowerCase()}` : ''}
            </p>
          </div>
        </div>

        {/* Páginas */}
        <div className="hidden items-center gap-1.5 md:flex">
          <button type="button" className={btn} onClick={() => goTo(Math.max(1, page - 1))} disabled={page <= 1} aria-label={v.prev}>
            <ChevronLeft size={16} aria-hidden />
          </button>
          <span className="min-w-[7.5rem] text-center font-mono text-[11px] uppercase tracking-[0.12em] text-paper/80 tabular-nums">
            {v.page} {page} {v.of} {total || '–'}
          </span>
          <button type="button" className={btn} onClick={() => goTo(Math.min(total, page + 1))} disabled={!total || page >= total} aria-label={v.next}>
            <ChevronRight size={16} aria-hidden />
          </button>
        </div>

        {/* Zoom */}
        <div className="hidden items-center gap-1.5 border-l border-paper/10 pl-3 sm:flex">
          <button type="button" className={btn} onClick={() => zoomBy(-1)} disabled={scale <= ZOOM_STEPS[0]} aria-label={v.zoomOut}>
            <Minus size={15} aria-hidden />
          </button>
          <span className="w-12 text-center font-mono text-[11px] tabular-nums text-paper/80">{Math.round(scale * 100)}%</span>
          <button type="button" className={btn} onClick={() => zoomBy(1)} disabled={scale >= ZOOM_STEPS[ZOOM_STEPS.length - 1]} aria-label={v.zoomIn}>
            <Plus size={15} aria-hidden />
          </button>
          <button type="button" className={`${btn} ${zoom === null ? 'border-signal text-paper' : ''}`} onClick={() => setZoom(null)} aria-label={v.fit} aria-pressed={zoom === null} title={v.fit}>
            <Maximize size={14} aria-hidden />
          </button>
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-1.5 border-l border-paper/10 pl-3">
          <a href={site.cv} target="_blank" rel="noopener noreferrer" className={`${btn} hidden sm:flex`} aria-label={v.openTab} title={v.openTab}>
            <ExternalLink size={15} aria-hidden />
          </a>
          <a
            href={site.cv}
            download={site.cvFileName}
            className="inline-flex h-9 items-center gap-2 bg-signal px-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-[#f0333e]"
          >
            <Download size={14} aria-hidden />
            <span className="hidden sm:inline">{v.download}</span>
          </a>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center bg-paper text-ink transition-colors hover:bg-signal hover:text-paper"
            aria-label={v.close}
          >
            <X size={16} aria-hidden />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Miniaturas */}
        {doc && total > 1 && (
          <nav className="hidden w-[148px] shrink-0 overflow-y-auto border-r border-paper/10 bg-ink-2 p-4 lg:block" aria-label={v.pages}>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">{v.pages}</p>
            <ol className="space-y-4">
              {Array.from({ length: total }, (_, i) => (
                <li key={i}>
                  <button type="button" onClick={() => goTo(i + 1)} aria-current={page === i + 1 ? 'page' : undefined} className="group block w-full text-left">
                    <span className={`block border-2 transition-colors ${page === i + 1 ? 'border-signal' : 'border-transparent group-hover:border-paper/40'}`}>
                      <PdfPage doc={doc} number={i + 1} scale={108 / base.w} base={base} />
                    </span>
                    <span className={`mt-1.5 block text-center font-mono text-[10px] ${page === i + 1 ? 'text-paper' : 'text-paper/45'}`}>{i + 1}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Documento */}
        <div ref={scrollRef} className="grid-lines relative min-w-0 flex-1 overflow-auto bg-[#1d1e21] text-paper" tabIndex={0} aria-label={v.title}>
          {status === 'loading' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60" role="status">
                <span className="caret inline-block h-3 w-2 bg-signal" aria-hidden="true" />
                {v.loading}
              </p>
            </div>
          )}
          {status === 'error' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <p className="text-sm text-paper/70">{v.error}</p>
              <a href={site.cv} download={site.cvFileName} className="inline-flex items-center gap-2 bg-signal px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                <Download size={14} aria-hidden /> {v.download}
              </a>
            </div>
          )}
          {doc && (
            <div className="flex min-w-max flex-col items-center gap-6 px-3 py-6 md:px-12 md:py-10">
              {Array.from({ length: total }, (_, i) => (
                <div key={i} ref={(el) => void (pageRefs.current[i] = el)} data-page={i + 1} className="relative">
                  <PdfPage doc={doc} number={i + 1} scale={scale} base={base} />
                  <span className="absolute -left-1 top-0 hidden -translate-x-full pr-3 font-mono text-[10px] text-paper/40 md:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Navegación móvil */}
      {doc && (
        <div className="flex shrink-0 items-center justify-between border-t border-paper/10 bg-ink px-3 py-2 md:hidden">
          <button type="button" className={btn} onClick={() => goTo(Math.max(1, page - 1))} disabled={page <= 1} aria-label={v.prev}>
            <ChevronLeft size={16} aria-hidden />
          </button>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/80">
            {v.page} {page} {v.of} {total}
          </span>
          <div className="flex gap-1.5">
            <button type="button" className={btn} onClick={() => zoomBy(-1)} aria-label={v.zoomOut}>
              <Minus size={15} aria-hidden />
            </button>
            <button type="button" className={btn} onClick={() => zoomBy(1)} aria-label={v.zoomIn}>
              <Plus size={15} aria-hidden />
            </button>
            <button type="button" className={btn} onClick={() => goTo(Math.min(total, page + 1))} disabled={page >= total} aria-label={v.next}>
              <ChevronRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
