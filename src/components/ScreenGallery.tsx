import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import type { ProjectImage } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { Modal } from './Modal'

type Props = { images: ProjectImage[]; name: string; domain: string }

/**
 * Galería de pantallas reales: alternar con miniaturas o flechas, ampliar en
 * pantalla completa y leer el pie de cada captura. No altera las imágenes.
 */
export function ScreenGallery({ images, name, domain }: Props) {
  const { l, t } = useLanguage()
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const current = images[active]
  const go = (dir: number) => setActive((a) => (a + dir + images.length) % images.length)

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
    >
      {/* Barra del visor */}
      <div className="flex items-center justify-between bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/70">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
          {domain} / {current.caption ? l(current.caption) : ''}
        </span>
        <span className="tabular-nums">
          {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
      </div>

      <div className="group relative aspect-[1912/905] w-full overflow-hidden bg-ink">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={current.src}
            src={current.src}
            alt={l(current.alt)}
            width={1912}
            height={905}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.projects.prev}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink/85 text-paper transition-colors hover:bg-signal"
            >
              <ChevronLeft size={18} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.projects.next}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink/85 text-paper transition-colors hover:bg-signal"
            >
              <ChevronRight size={18} aria-hidden />
            </button>
          </>
        )}
        <button
          type="button"
          onClick={() => setZoom(true)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-2 bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors hover:bg-signal"
        >
          <Maximize2 size={13} aria-hidden /> {t.caseStudy.zoom}
        </button>
      </div>

      {/* Miniaturas */}
      <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))` }} role="tablist" aria-label={t.caseStudy.gallery}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className="group text-left"
          >
            <span className={`relative block aspect-[16/8] overflow-hidden border transition-colors ${i === active ? 'border-signal' : 'border-ink/15 hover:border-ink/50'}`}>
              <img src={img.thumb ?? img.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
              {i !== active && <span className="absolute inset-0 bg-paper/30" aria-hidden="true" />}
            </span>
            <span className="mt-1.5 flex gap-2 font-mono text-[10px] uppercase tracking-wider">
              <span className={i === active ? 'text-signal' : 'text-mute-ink'}>{String(i + 1).padStart(2, '0')}</span>
              <span className="truncate">{img.caption ? l(img.caption) : ''}</span>
            </span>
          </button>
        ))}
      </div>

      <Modal open={zoom} onClose={() => setZoom(false)} labelledBy="screen-zoom-title" variant="lightbox">
        <figure className="flex max-h-full w-full flex-col items-center gap-3">
          <img src={current.src} alt={l(current.alt)} className="max-h-[82vh] w-auto max-w-full object-contain shadow-2xl" />
          <figcaption id="screen-zoom-title" className="font-mono text-[11px] uppercase tracking-widest text-paper">
            {name} — {current.caption ? l(current.caption) : ''}
          </figcaption>
        </figure>
      </Modal>
    </div>
  )
}
