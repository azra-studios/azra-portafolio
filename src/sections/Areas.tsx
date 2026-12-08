import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { areas, type AreaId } from '../data/areas'
import { projects } from '../data/projects'
import { useLanguage } from '../hooks/useLanguage'
import { useCaseStudy } from '../hooks/useCaseStudy'
import { AreaIllustration } from '../components/Illustrations'
import { ProjectLogo } from '../components/ProjectLogo'
import { SectionHeader } from '../components/SectionHeader'
import { TechList } from '../components/TechList'

const EASE = [0.22, 1, 0.36, 1] as const

/** Áreas como acordeón de especificaciones: una abierta a la vez, Full Stack por defecto. */
export function Areas() {
  const { t, l, ll } = useLanguage()
  const { open } = useCaseStudy()
  const [active, setActive] = useState<AreaId | null>('fullstack')

  return (
    <section id="areas" className="relative bg-ink py-24 text-paper md:py-32" aria-labelledby="areas-title">
      <div className="container-azra">
        <SectionHeader index="03" eyebrow={t.areas.eyebrow} titleA={t.areas.titleA} titleB={t.areas.titleB} intro={t.areas.intro} id="areas-title" />

        <div className="mt-16 border-t border-paper/15 md:mt-20">
          {areas.map((area) => {
            const isOpen = active === area.id
            const related = projects.filter((p) => p.areas.includes(area.id))
            return (
              <div key={area.id} className="border-b border-paper/15">
                <h3>
                  <button
                    type="button"
                    id={`area-btn-${area.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`area-panel-${area.id}`}
                    onClick={() => setActive(isOpen ? null : area.id)}
                    className="group grid w-full grid-cols-12 items-center gap-x-6 gap-y-1 py-6 text-left md:py-8"
                  >
                    <span className={`col-span-2 font-mono text-[11px] md:col-span-1 ${isOpen ? 'text-signal' : 'text-paper/45'}`}>{area.number}</span>
                    <span
                      className={`display-md col-span-8 transition-[color,transform] duration-500 group-hover:translate-x-2 md:col-span-6 ${isOpen ? 'text-paper' : 'text-paper/60 group-hover:text-paper'}`}
                    >
                      {l(area.title)}
                    </span>
                    <span className="col-span-12 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45 md:col-span-4 md:block">
                      {area.tag} — {l(area.tagline)}
                    </span>
                    <span className="col-span-2 flex justify-end md:col-span-1">
                      <span className={`flex h-10 w-10 items-center justify-center border transition-colors duration-500 ${isOpen ? 'border-signal bg-signal' : 'border-paper/20 group-hover:border-paper'}`}>
                        <Plus size={16} aria-hidden className={`transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`} />
                      </span>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`area-panel-${area.id}`}
                      role="region"
                      aria-labelledby={`area-btn-${area.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-x-6 gap-y-8 pb-10">
                        <div className="crop col-span-12 bg-ink-2 p-5 [--crop-color:var(--color-signal)] md:col-span-4 md:col-start-2">
                          <div className="grid-lines flex aspect-[4/3] items-center justify-center text-paper">
                            <motion.div
                              className="w-[78%]"
                              initial={{ opacity: 0, scale: 0.92 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
                            >
                              <AreaIllustration id={area.id} active />
                            </motion.div>
                          </div>
                          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/45">FIG. A{area.number}</p>
                        </div>

                        <div className="col-span-12 md:col-span-4">
                          <p className="text-[17px] leading-relaxed text-paper/85">{l(area.description)}</p>
                          <p className="eyebrow mb-3 mt-7 text-paper/45">{t.areas.techs}</p>
                          <TechList ids={area.techs} tone="dark" size="sm" />
                          <p className="eyebrow mb-3 mt-7 text-paper/45">{t.areas.skills}</p>
                          <ul>
                            {ll(area.practices).map((s, i) => (
                              <li key={s} className="flex items-baseline gap-3 border-t border-paper/10 py-2 text-[14px] text-paper/80">
                                <span className="font-mono text-[10px] text-paper/40">{String(i + 1).padStart(2, '0')}</span>
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="col-span-12 md:col-span-3">
                          <p className="eyebrow mb-3 text-paper/45">{t.areas.related}</p>
                          {related.length ? (
                            <ul className="space-y-2">
                              {related.map((p) => (
                                <li key={p.id}>
                                  <button
                                    type="button"
                                    onClick={() => open(p)}
                                    className="group flex w-full items-center gap-3 border border-paper/15 p-2 pr-3 text-left transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                                  >
                                    <ProjectLogo project={p} size={32} tone="light" />
                                    <span className="flex-1 font-mono text-[11px] uppercase tracking-wider">{p.name}</span>
                                    <ArrowUpRight size={13} className="shrink-0 transition-transform group-hover:rotate-45" aria-hidden />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-paper/50">{t.areas.none}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
