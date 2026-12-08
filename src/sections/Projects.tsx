import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { useCaseStudy } from '../hooks/useCaseStudy'
import { useMotionPrefs } from '../hooks/useMotionPrefs'
import { ProjectLogo } from '../components/ProjectLogo'
import { ProjectPreview } from '../components/ProjectPreview'
import { SectionHeader } from '../components/SectionHeader'
import { TechList } from '../components/TechList'

const SCREEN_MS = 4800
const EASE = [0.22, 1, 0.36, 1] as const

const screensOf = (p: Project) => p.images ?? []

/**
 * Visor de proyectos tipo "expediente": índice a la izquierda, pantallas reales
 * a la derecha. Recorre automáticamente las pantallas de cada proyecto y pasa
 * al siguiente; se pausa al pasar el cursor, al enfocar, fuera de pantalla o
 * con la pausa global de movimiento.
 */
export function Projects() {
  const { t, l } = useLanguage()
  const { open } = useCaseStudy()
  const { paused: motionPaused, reduced } = useMotionPrefs()
  const [pi, setPi] = useState(0)
  const [si, setSi] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [hovering, setHovering] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const inView = useInView(stageRef, { amount: 0.35 })

  const project = projects[pi]
  const screens = screensOf(project)
  const screen = screens[si]
  const running = autoplay && !motionPaused && !hovering && inView

  const selectProject = (index: number) => {
    setPi(index)
    setSi(0)
  }

  const step = useCallback(
    (dir: 1 | -1) => {
      const count = screensOf(projects[pi]).length || 1
      const nextSi = si + dir
      if (nextSi >= count) {
        setPi((pi + 1) % projects.length)
        setSi(0)
      } else if (nextSi < 0) {
        const prevPi = (pi - 1 + projects.length) % projects.length
        setPi(prevPi)
        setSi(Math.max(0, screensOf(projects[prevPi]).length - 1))
      } else setSi(nextSi)
    },
    [pi, si],
  )

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => step(1), SCREEN_MS)
    return () => window.clearTimeout(id)
  }, [running, step])

  const onListKey = (e: React.KeyboardEvent) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (pi + dir + projects.length) % projects.length
    selectProject(next)
    document.getElementById(`project-tab-${projects[next].id}`)?.focus()
  }

  return (
    <section id="projects" className="relative overflow-hidden bg-paper py-24 text-ink md:py-32" aria-labelledby="projects-title">
      <div className="container-azra">
        <SectionHeader
          index="01"
          eyebrow={t.projects.eyebrow}
          titleA={t.projects.titleA}
          titleB={t.projects.titleB}
          intro={t.projects.intro}
          tone="light"
          id="projects-title"
          aside={
            <p className="eyebrow text-mute-ink">
              {String(projects.length).padStart(2, '0')} {t.projects.count} ·{' '}
              {projects.reduce((n, p) => n + screensOf(p).length, 0)} {t.projects.screens}
            </p>
          }
        />

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-20">
          {/* Índice */}
          <div className="col-span-12 lg:col-span-4">
            <div
              role="tablist"
              aria-label={t.projects.select}
              aria-orientation="vertical"
              onKeyDown={onListKey}
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-ink/15 lg:px-0 lg:pb-0"
            >
              {projects.map((p, i) => {
                const active = i === pi
                return (
                  <button
                    key={p.id}
                    id={`project-tab-${p.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="project-stage"
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectProject(i)}
                    className={`group relative flex shrink-0 items-center gap-4 overflow-hidden border px-4 py-3 text-left transition-colors duration-500 lg:border-x-0 lg:border-t-0 lg:px-4 lg:py-5 ${
                      active ? 'border-ink bg-ink text-paper' : 'border-ink/15 hover:bg-ink/[0.04]'
                    }`}
                  >
                    <span className={`hidden font-mono text-[10px] lg:block ${active ? 'text-signal' : 'text-mute-ink'}`}>{String(i + 1).padStart(2, '0')}</span>
                    <ProjectLogo project={p} size={40} tone={active ? 'light' : 'dark'} className="transition-transform duration-500 group-hover:scale-105" />
                    <span className="min-w-0">
                      <span className="condensed block whitespace-nowrap text-[1.35rem] font-extrabold uppercase leading-none tracking-[0.01em] lg:text-[1.9rem]">{p.name}</span>
                      <span className={`mt-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] ${active ? 'text-paper/60' : 'text-mute-ink'}`}>
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${p.status === 'live' ? 'bg-emerald-500' : 'bg-signal'}`} aria-hidden="true" />
                        <span className="whitespace-nowrap">{p.status === 'live' ? t.projects.live : t.projects.inDev}</span>
                        <span className="hidden whitespace-nowrap xl:inline">· {l(p.category)}</span>
                      </span>
                    </span>
                    {active && (
                      <span
                        key={`${pi}-${si}-${running}`}
                        className="grow-run absolute bottom-0 left-0 h-[2px] w-full bg-signal"
                        data-running={running && !reduced}
                        style={{ animationDuration: `${SCREEN_MS}ms` }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                )
              })}
            </div>
            {/* Índice activo y atajos */}
            <div className="mt-10 hidden lg:block" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.p
                  key={pi}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="display-xl text-[clamp(6rem,11vw,11rem)] text-ink/[0.07]"
                >
                  {String(pi + 1).padStart(2, '0')}
                </motion.p>
              </AnimatePresence>
              <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-mute-ink">
                ↑ ↓ {t.projects.select}
                <br />← → {t.projects.screens}
              </p>
            </div>
          </div>

          {/* Escenario */}
          <div
            ref={stageRef}
            id="project-stage"
            role="tabpanel"
            aria-labelledby={`project-tab-${project.id}`}
            aria-roledescription={t.projects.viewer}
            className="col-span-12 lg:col-span-8"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            onFocus={() => setHovering(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHovering(false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') step(1)
              if (e.key === 'ArrowLeft') step(-1)
            }}
          >
            <div className="crop bg-ink text-paper [--crop-color:var(--color-ink)]">
              {/* Barra superior */}
              <div className="flex items-center justify-between gap-4 border-b border-paper/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                  <span className="truncate">
                    {project.domain}
                    {screen?.caption && <span className="text-paper"> / {l(screen.caption)}</span>}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <span className="mr-2 tabular-nums">
                    {String(si + 1).padStart(2, '0')}/{String(Math.max(screens.length, 1)).padStart(2, '0')}
                  </span>
                  <button type="button" onClick={() => step(-1)} aria-label={t.projects.prev} className="flex h-7 w-7 items-center justify-center border border-paper/15 hover:border-paper hover:text-paper">
                    <ChevronLeft size={14} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoplay((a) => !a)}
                    aria-pressed={autoplay}
                    aria-label={autoplay ? t.projects.pause : t.projects.play}
                    className="flex h-7 w-7 items-center justify-center bg-paper text-ink hover:bg-signal hover:text-paper"
                  >
                    {autoplay ? <Pause size={12} aria-hidden /> : <Play size={12} aria-hidden />}
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label={t.projects.next} className="flex h-7 w-7 items-center justify-center border border-paper/15 hover:border-paper hover:text-paper">
                    <ChevronRight size={14} aria-hidden />
                  </button>
                </span>
              </div>

              {/* Pantalla */}
              <div className="relative aspect-[1912/905] overflow-hidden bg-ink-2">
                <AnimatePresence initial={false} mode="popLayout">
                  {screen ? (
                    <motion.button
                      key={screen.src}
                      type="button"
                      onClick={() => open(project)}
                      className="absolute inset-0 block h-full w-full cursor-zoom-in"
                      aria-label={`${t.projects.details}: ${project.name}`}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
                      animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
                    >
                      <img src={screen.src} alt={l(screen.alt)} width={1912} height={905} decoding="async" className="h-full w-full object-cover object-top" />
                    </motion.button>
                  ) : (
                    <ProjectPreview key={project.id} url={project.url} name={project.name} domain={project.domain} className="absolute inset-0" />
                  )}
                </AnimatePresence>
              </div>

              {/* Miniaturas */}
              {screens.length > 1 && (
                <div className="grid gap-px border-t border-paper/10 bg-paper/10" style={{ gridTemplateColumns: `repeat(${screens.length}, minmax(0, 1fr))` }}>
                  {screens.map((s, i) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setSi(i)}
                      aria-label={s.caption ? l(s.caption) : `${i + 1}`}
                      aria-current={i === si ? 'true' : undefined}
                      className="group relative flex items-center gap-3 bg-ink px-3 py-2.5 text-left"
                    >
                      <span className="relative hidden aspect-[16/9] w-16 shrink-0 overflow-hidden sm:block">
                        <img src={s.thumb ?? s.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                        {i !== si && <span className="absolute inset-0 bg-ink/50 transition-opacity group-hover:opacity-0" aria-hidden="true" />}
                      </span>
                      <span className={`truncate font-mono text-[10px] uppercase tracking-[0.14em] ${i === si ? 'text-paper' : 'text-paper/45 group-hover:text-paper/80'}`}>
                        <span className={i === si ? 'text-signal' : ''}>{String(i + 1).padStart(2, '0')}</span> {s.caption ? l(s.caption) : ''}
                      </span>
                      {i === si && <motion.span layoutId="screen-active" className="absolute inset-x-0 top-0 h-[2px] bg-signal" />}
                    </button>
                  ))}
                </div>
              )}

              {/* Información */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="grid grid-cols-12 gap-x-6 gap-y-5 border-t border-paper/10 p-5 md:p-6"
                >
                  <div className="col-span-12 md:col-span-7">
                    <p className="eyebrow mb-2 text-paper/50">{l(project.category)}</p>
                    <p className="text-[15px] leading-relaxed text-paper/80">{l(project.summary)}</p>
                    <div className="mt-4">
                      <p className="eyebrow mb-2 text-paper/45">{t.projects.stack}</p>
                      {project.stack.length ? (
                        <TechList ids={project.stack} tone="dark" size="sm" />
                      ) : (
                        <p className="font-mono text-[11px] uppercase tracking-wider text-paper/40">{t.projects.stackPending}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 flex flex-wrap items-end gap-2 md:col-span-5 md:flex-col md:items-stretch md:justify-end">
                    <button
                      type="button"
                      onClick={() => open(project)}
                      className="group inline-flex items-center justify-between gap-4 bg-signal px-5 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-[#f0333e]"
                    >
                      {t.projects.details}
                      <span className="h-px w-5 bg-current transition-all duration-500 group-hover:w-9" aria-hidden />
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-4 border border-paper/25 px-5 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] transition-colors hover:border-paper"
                    >
                      {t.projects.visit} <ArrowUpRight size={14} aria-hidden />
                      <span className="sr-only"> {project.name} ({t.a11y.external})</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {project.name}
        {screen?.caption ? ` — ${l(screen.caption)}` : ''}
      </p>
    </section>
  )
}
