import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { services } from '../data/services'
import { useLanguage } from '../hooks/useLanguage'
import { useContactIntent } from '../hooks/useContactIntent'
import { scrollToId } from '../hooks/useSmoothScroll'
import { ServiceIcon } from '../components/Illustrations'
import { SectionHeader } from '../components/SectionHeader'
import { TechList } from '../components/TechList'

/** Distribución en la matriz: 2 módulos grandes, 3 medianos y el complementario en una fila baja. */
const SPAN: Record<string, string> = {
  web: 'md:col-span-6',
  saas: 'md:col-span-6',
  ux: 'md:col-span-4',
  automation: 'md:col-span-4',
  api: 'md:col-span-4',
  content: 'md:col-span-12',
}

export function Services() {
  const { t, l, ll } = useLanguage()
  const { setService } = useContactIntent()

  const choose = (id: string) => {
    setService(id)
    scrollToId('contact')
  }

  return (
    <section id="services" className="relative bg-paper py-24 text-ink md:py-32" aria-labelledby="services-title">
      <div className="container-azra">
        <SectionHeader index="04" eyebrow={t.services.eyebrow} titleA={t.services.titleA} titleB={t.services.titleB} intro={t.services.intro} tone="light" id="services-title" />

        <ol className="mt-16 grid grid-cols-12 gap-px border border-ink/15 bg-ink/15 md:mt-20">
          {services.map((s, i) => {
            const primary = s.weight === 'primary'
            return (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8%' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative col-span-12 flex bg-paper ${SPAN[s.id]}`}
              >
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-signal transition-transform duration-700 ease-[var(--ease-azra)] group-hover:scale-x-100 group-focus-within:scale-x-100" aria-hidden="true" />
                <div className={`flex w-full flex-col p-6 md:p-8 ${primary ? '' : 'md:flex-row md:items-center md:gap-10 md:py-6'}`}>
                  <div className={`flex items-start justify-between ${primary ? 'mb-10' : 'mb-6 md:mb-0 md:w-24 md:shrink-0'}`}>
                    <span className="font-mono text-[11px] text-signal">{s.number}</span>
                    <span className={`text-ink transition-transform duration-700 ease-[var(--ease-azra)] group-hover:-translate-y-1 ${primary ? '' : 'md:hidden'}`}>
                      <ServiceIcon id={s.illustration} />
                    </span>
                  </div>
                  <h3 className={`${primary ? 'display-md' : 'condensed text-2xl font-bold uppercase text-ink/75 md:w-80 md:shrink-0'}`}>{l(s.title)}</h3>
                  <div className={`flex flex-1 flex-col ${primary ? 'mt-4' : 'mt-3 md:mt-0'}`}>
                    <p className={`max-w-xl text-[14px] leading-relaxed ${primary ? 'text-ink/75' : 'text-mute-ink'}`}>{l(s.description)}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                      {ll(s.tags).map((tag) => (
                        <li key={tag} className="font-mono text-[10px] uppercase tracking-wider text-mute-ink">
                          / {tag}
                        </li>
                      ))}
                    </ul>
                    <TechList ids={s.techs} tone="light" size="sm" className="mt-4" />
                  </div>
                  <div className={primary ? 'mt-8' : 'mt-6 md:mt-0'}>
                    <button
                      type="button"
                      onClick={() => choose(s.id)}
                      className={`inline-flex items-center gap-3 px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                        primary ? 'bg-ink text-paper hover:bg-signal' : 'border border-ink/25 hover:border-ink'
                      }`}
                    >
                      {t.services.cta}
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
                      <span className="sr-only">: {l(s.title)}</span>
                    </button>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
