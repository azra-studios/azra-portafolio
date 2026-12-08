import { motion } from 'motion/react'
import { techByGroup, techGroups } from '../data/technologies'
import { useLanguage } from '../hooks/useLanguage'
import { SectionHeader } from '../components/SectionHeader'
import { TechIcon } from '../components/TechIcon'
import { brandColor } from '../components/TechList'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Stack como diagrama de capas: cada capa es una banda con sus tecnologías
 * (logotipo + nombre). Un eje vertical con nodos une las capas, de la interfaz
 * a la infraestructura.
 */
export function Stack() {
  const { t, l } = useLanguage()
  return (
    <section id="stack" className="relative overflow-hidden bg-paper py-24 text-ink md:py-32" aria-labelledby="stack-title">
      <div className="container-azra">
        <SectionHeader index="02" eyebrow={t.stack.eyebrow} titleA={t.stack.titleA} titleB={t.stack.titleB} intro={t.stack.intro} tone="light" id="stack-title" />

        <ol className="relative mt-16 md:mt-20">
          {/* Eje */}
          <motion.span
            className="absolute bottom-6 left-[11px] top-6 hidden w-px origin-top bg-ink/20 md:block"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1.6, ease: EASE }}
            aria-hidden="true"
          />
          {techGroups.map((group, gi) => {
            const techs = techByGroup(group.id)
            return (
              <motion.li
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8%' }}
                transition={{ duration: 0.8, delay: gi * 0.06, ease: EASE }}
                className="relative grid grid-cols-12 gap-x-6 gap-y-4 border-t border-ink/15 py-6 md:pl-10"
              >
                {/* Nodo */}
                <span className="absolute left-[6px] top-8 hidden h-[11px] w-[11px] border border-ink bg-paper md:block" aria-hidden="true">
                  <span className="absolute inset-[2px] bg-signal" />
                </span>
                <div className="col-span-12 md:col-span-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute-ink">
                    {t.stack.layer} L{String(gi + 1).padStart(2, '0')}
                  </p>
                  <h3 className="display-md mt-1 text-[clamp(1.6rem,2.4vw,2.4rem)]">{l(group.label)}</h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute-ink">
                    {String(techs.length).padStart(2, '0')} {t.stack.tools}
                  </p>
                </div>
                <ul className="col-span-12 grid grid-cols-2 border-l border-t border-ink/15 sm:grid-cols-3 md:col-span-9 lg:grid-cols-4">
                  {techs.map((tech, ti) => (
                    <motion.li
                      key={tech.id}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.15 + ti * 0.04 }}
                      className="group relative flex items-center gap-3 border-b border-r border-ink/15 bg-paper px-4 py-4 transition-colors duration-300 hover:bg-ink hover:text-paper"
                    >
                      <span
                        className="inline-flex text-[var(--b-light,currentColor)] transition-colors duration-300 group-hover:text-[var(--b-dark,currentColor)]"
                        style={{ '--b-light': brandColor(tech, 'light'), '--b-dark': brandColor(tech, 'dark') } as React.CSSProperties}
                      >
                        <TechIcon tech={tech} className="h-6 w-6 md:h-7 md:w-7" />
                      </span>
                      <span className="text-[14px] font-medium leading-tight">{tech.name}</span>
                      <span className="absolute right-3 top-2 font-mono text-[9px] text-mute-ink transition-colors group-hover:text-paper/50">
                        {String(ti + 1).padStart(2, '0')}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
