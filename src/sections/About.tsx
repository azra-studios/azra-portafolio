import { motion } from 'motion/react'
import { experience } from '../data/experience'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { AzraMark } from '../components/AzraMark'
import { Pending } from '../components/Pending'
import { RevealText } from '../components/RevealText'

const EASE = [0.22, 1, 0.36, 1] as const

export function About() {
  const { t, l, ll, lang } = useLanguage()

  const facts = [
    { label: t.about.location, value: site.location.city },
    { label: t.about.education, value: t.about.educationValue },
    { label: t.about.status, value: t.about.statusValue },
  ]

  return (
    <section id="about" className="relative bg-ink-2 py-24 text-paper md:py-32" aria-labelledby="about-title">
      <div className="container-azra">
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="bg-signal px-1.5 py-0.5 text-paper">§05</span>
          <span>{t.about.eyebrow}</span>
          <span className="h-px flex-1 bg-paper/15" />
          <span className="hidden text-mute sm:inline">{lang === 'es' ? 'Hoja' : 'Sheet'} 05/06</span>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <RevealText
                key={lang}
                id="about-title"
                className="display-lg"
                lines={[{ text: t.about.titleA }, { text: t.about.titleB, className: 'text-mute' }]}
              />
              <AzraMark title="" aria-hidden="true" className="mt-10 w-40 text-paper/15" />
              <p className="mt-8 max-w-sm font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-mute">
                {t.hero.concept}
                <br />
                <span className="text-paper">{t.hero.tagline}</span> {t.hero.taglineB}
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="space-y-6 text-[17px] leading-relaxed text-paper/80 md:text-lg">
              {[t.about.p1, t.about.p2, t.about.p3].map((p, i) => (
                <motion.p
                  key={`${lang}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                  className={i === 0 ? 'font-display text-[1.45rem] font-medium leading-snug tracking-[-0.02em] text-paper [font-stretch:92%] md:text-[1.7rem]' : ''}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 border-t border-paper/15 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-paper/15 py-4 sm:border-b-0 sm:pr-4">
                  <dt className="eyebrow mb-1 text-mute">{f.label}</dt>
                  <dd className="text-sm font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="eyebrow mb-2 mt-16 flex items-center gap-3 text-mute">
              <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
              {t.about.experience}
            </h3>
            <ol>
              {experience.map((e, i) => (
                <motion.li
                  key={e.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                  className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b border-paper/15 py-5"
                >
                  <span className="col-span-1 font-mono text-[10px] text-mute">{String(i + 1).padStart(2, '0')}</span>
                  <div className="col-span-11 sm:col-span-8">
                    <p className="display-md text-[1.5rem] transition-transform duration-500 group-hover:translate-x-1 md:text-[1.9rem]">{e.company}</p>
                    {e.role ? <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/80">{l(e.role)}</p> : <div className="mt-2"><Pending field={`experience.${e.id}.role`} /></div>}
                  </div>
                  <div className="col-span-11 col-start-2 font-mono text-[11px] uppercase tracking-wider text-signal sm:col-span-3 sm:text-right">
                    {e.period ? l(e.period) : <Pending field="period" />}
                    {e.location && <span className="block text-mute">{e.location}</span>}
                  </div>
                  {e.highlights && (
                    <ul className="col-span-11 col-start-2 mt-2 space-y-2">
                      {ll(e.highlights).map((h) => (
                        <li key={h} className="flex gap-3 text-[14px] leading-relaxed text-paper/70">
                          <span className="mt-[0.6em] h-1 w-1 shrink-0 bg-signal" aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
