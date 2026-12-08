import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import type { Project, ProjectImage } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { useCaseStudy } from '../hooks/useCaseStudy'
import { useMotionPrefs } from '../hooks/useMotionPrefs'

gsap.registerPlugin(ScrollTrigger)

type Figure = { project: Project; image: ProjectImage; fig: number; duplicate?: boolean }

const ALL: Figure[] = projects.flatMap((p) => (p.images ?? []).map((image) => ({ project: p, image, fig: 0 }))).map((f, i) => ({ ...f, fig: i + 1 }))

/** Reparte las figuras en columnas intercalando proyectos y completa cada columna hasta `min` elementos. */
function columns(count: number, min: number): Figure[][] {
  const cols: Figure[][] = Array.from({ length: count }, () => [])
  ALL.forEach((f, i) => cols[i % count].push(f))
  return cols.map((col, ci) => {
    const filled = [...col]
    let k = ci * 2
    while (filled.length < min) filled.push({ ...ALL[k++ % ALL.length], duplicate: true })
    return filled
  })
}

const COLS = columns(3, 6)
const SPEED = [-14, 10, -20]

/**
 * Archivo de pantallas: tres columnas de capturas reales que se desplazan a
 * distinta velocidad con el scroll (GSAP ScrollTrigger). No secuestra el scroll.
 */
export function Archive() {
  const { t, l } = useLanguage()
  const { reduced } = useMotionPrefs()
  const { open } = useCaseStudy()
  const sectionRef = useRef<HTMLElement>(null)
  const colRefs = useRef<(HTMLDivElement | null)[]>([])

  useLayoutEffect(() => {
    if (reduced || !sectionRef.current) return
    const ctx = gsap.context(() => {
      colRefs.current.forEach((col, i) => {
        if (!col) return
        gsap.fromTo(
          col,
          { yPercent: SPEED[i] * -0.6 },
          { yPercent: SPEED[i], ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 } },
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-ink text-paper" aria-label={t.mosaic.label}>
      <div className="container-azra relative z-10 flex items-center gap-4 border-b border-paper/10 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
        <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
        <span className="text-paper">{t.mosaic.eyebrow}</span>
        <span className="h-px flex-1 bg-paper/10" />
        <span>
          {String(ALL.length).padStart(2, '0')} {t.mosaic.fig.replace('.', '')}s
        </span>
      </div>

      <div className="relative h-[min(110vh,1080px)] min-h-[560px] overflow-hidden">
        <div className="container-azra grid h-full grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {COLS.map((col, ci) => (
            <div key={ci} ref={(el) => void (colRefs.current[ci] = el)} className={`flex flex-col gap-3 md:gap-5 ${ci === 2 ? 'hidden md:flex' : ''}`}>
              {col.map((f, j) => {
                const label = `${t.mosaic.fig} ${String(f.fig).padStart(2, '0')} — ${f.project.name} / ${f.image.caption ? l(f.image.caption) : ''}`
                return (
                  <button
                    key={`${f.image.src}-${j}`}
                    type="button"
                    onClick={() => open(f.project)}
                    tabIndex={f.duplicate ? -1 : 0}
                    aria-hidden={f.duplicate || undefined}
                    aria-label={label}
                    className="group relative block w-full shrink-0 overflow-hidden border border-paper/10 bg-ink-2 text-left outline-offset-2"
                  >
                    <img
                      src={f.image.thumb ?? f.image.src}
                      alt=""
                      width={800}
                      height={379}
                      loading="lazy"
                      decoding="async"
                      className="block aspect-[1912/905] w-full object-cover object-top transition duration-700 ease-[var(--ease-azra)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between gap-3 bg-ink/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-transform duration-500 ease-[var(--ease-azra)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
                      <span className="truncate">{label}</span>
                    </span>
                    <span className="absolute left-2 top-2 bg-ink/80 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-paper/80">
                      {t.mosaic.fig} {String(f.fig).padStart(2, '0')}
                    </span>
                    <span className="pointer-events-none absolute inset-0 border-2 border-signal opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--color-ink)_0%,transparent_16%,transparent_84%,var(--color-ink)_100%)]" />
      </div>

      <div className="container-azra relative z-10 border-t border-paper/10 py-4">
        <p className="text-xs text-mute">{t.mosaic.caption}</p>
      </div>
    </section>
  )
}
