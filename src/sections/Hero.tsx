import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDownRight, FileText } from 'lucide-react'
import { site } from '../config/site'
import { technologies } from '../data/technologies'
import { useLanguage } from '../hooks/useLanguage'
import { useMotionPrefs } from '../hooks/useMotionPrefs'
import { usePointerParallax } from '../hooks/usePointerParallax'
import { scrollToId } from '../hooks/useSmoothScroll'
import { useCvViewer } from '../hooks/useCvViewer'
import { AvailabilityBadge } from '../components/AvailabilityBadge'
import { AzraMark } from '../components/AzraMark'
import { LiveClock } from '../components/LiveClock'
import { MagneticButton } from '../components/MagneticButton'
import { Marquee } from '../components/Marquee'
import { RevealText } from '../components/RevealText'
import { TechIcon } from '../components/TechIcon'
import { brandColor } from '../components/TechList'

const EASE = [0.22, 1, 0.36, 1] as const

/** Ficha técnica con la fotografía: revelado por escaneo, marca de agua AZRA e inclinación 3D sutil. */
function IdCard() {
  const { t, lang } = useLanguage()
  const { reduced, paused } = useMotionPrefs()
  const { x, y } = usePointerParallax(!reduced && !paused)
  const rotateY = useTransform(x, (v) => v * 5)
  const rotateX = useTransform(y, (v) => v * -4)
  const markX = useTransform(x, (v) => v * -14)
  const photoX = useTransform(x, (v) => v * 8)

  const rows = [
    { k: t.hero.name, v: 'Saúl E. Calderón B.' },
    { k: t.hero.role, v: site.role },
    { k: t.hero.base, v: site.location.city },
    { k: t.hero.education, v: lang === 'es' ? 'Ing. en Software · UAS' : 'Software Eng. · UAS' },
  ]

  return (
    <motion.div style={{ rotateX, rotateY, transformPerspective: 1400 }} className="crop relative [--crop-color:var(--color-signal)]">
      <div className="border border-paper/15 bg-ink-2">
        {/* Encabezado */}
        <div className="flex items-center justify-between border-b border-paper/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
          <span>{t.hero.card} — 001</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
            REV.{new Date().getFullYear()}
          </span>
        </div>

        {/* Fotografía */}
        <div className="grid-lines relative aspect-[5/4] overflow-hidden text-paper sm:aspect-[6/5]">
          <motion.div style={{ x: markX }} className="pointer-events-none absolute inset-x-[-6%] top-[8%] text-paper/[0.07]" aria-hidden="true">
            <AzraMark title="" className="w-full" />
          </motion.div>
          <motion.img
            src="/images/saul-calderon.webp"
            alt={lang === 'es' ? 'Fotografía de Saúl Eduardo Calderón Bojórquez' : 'Photograph of Saúl Eduardo Calderón Bojórquez'}
            width={1046}
            height={1018}
            fetchPriority="high"
            decoding="async"
            style={{ x: photoX }}
            initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.3, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
            className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom grayscale contrast-[1.08] transition-[filter] duration-700 hover:grayscale-0"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-ink-2 via-ink-2/70 to-transparent" aria-hidden="true" />
          {/* Línea de escaneo */}
          {!reduced && (
            <motion.span
              className="pointer-events-none absolute inset-x-0 h-px bg-signal shadow-[0_0_14px_2px_rgba(229,43,53,0.55)]"
              initial={{ top: '100%', opacity: 1 }}
              animate={{ top: '0%', opacity: [1, 1, 0] }}
              transition={{ duration: 1.3, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
              aria-hidden="true"
            />
          )}
          {/* Anotaciones */}
          <span className="absolute left-3 top-3 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/50">FIG. 00</span>
          <span className="absolute bottom-3 left-3 flex flex-col gap-1 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/70">
            {['Full Stack', 'UX/UI', 'SaaS'].map((tag, i) => (
              <span key={tag} className="flex items-center gap-2">
                <span className="text-signal">0{i + 1}</span>
                {tag}
              </span>
            ))}
          </span>
          <span className="absolute bottom-3 right-3 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/50">{site.location.coordinates}</span>
        </div>

        {/* Datos */}
        <dl className="divide-y divide-paper/10 border-t border-paper/10">
          {rows.map((r) => (
            <div key={r.k} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-3 px-4 py-2">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">{r.k}</dt>
              <dd className="truncate text-[13px] text-paper">{r.v}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[7.5rem_1fr] items-baseline gap-3 px-4 py-2">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">{t.hero.status}</dt>
            <dd>
              <AvailabilityBadge className="text-paper" />
            </dd>
          </div>
        </dl>
      </div>
    </motion.div>
  )
}

export function Hero() {
  const { t, lang } = useLanguage()
  const { openCv } = useCvViewer()
  const { reduced } = useMotionPrefs()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-12%'])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.25])

  return (
    <section id="top" ref={sectionRef} className="grain relative isolate overflow-hidden bg-ink text-paper" aria-labelledby="hero-title">
      {/* Retícula técnica con desvanecimiento radial */}
      <div
        className="grid-lines pointer-events-none absolute inset-0 text-paper"
        style={{ maskImage: 'radial-gradient(ellipse 70% 60% at 70% 40%, #000 20%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 70% 40%, #000 20%, transparent 75%)' }}
        aria-hidden="true"
      />

      <div className="container-azra relative pt-20 md:pt-[88px]">
        {/* Barra de sistema */}
        <div className="grid grid-cols-2 gap-4 border-y border-paper/10 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55 md:grid-cols-3">
          <span>
            AZRA® / {t.hero.system}
          </span>
          <span className="hidden justify-center md:flex">{t.hero.concept}</span>
          <span className="flex justify-end gap-2">
            <span className="hidden sm:inline">{t.hero.localTime} CDMX</span>
            <LiveClock className="text-paper" />
          </span>
        </div>

        <motion.div style={{ y: lift, opacity: fade }} className="grid grid-cols-12 gap-x-6 gap-y-12 pb-14 pt-10 md:pt-14 lg:min-h-[calc(100svh-210px)] lg:items-center lg:pb-10">
          {/* Manifiesto */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-7">
            <h1 id="hero-title">
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70"
              >
                <span className="text-paper/45">{t.hero.hello}</span>
                <span className="text-paper">{site.name}</span>
                <span className="text-signal">/</span>
                <span>{site.role}</span>
              </motion.span>
              <RevealText
                key={lang}
                as="span"
                immediate
                delay={0.2}
                className="display-xl block text-[clamp(3.6rem,8.6vw,9.75rem)]"
                lines={[{ text: t.hero.headlineA }, { text: t.hero.headlineB }, { text: t.hero.headlineC, className: 'text-mute' }]}
                suffix={<span className="caret ml-[0.06em] inline-block h-[0.72em] w-[0.36em] translate-y-[0.04em] bg-signal align-baseline" aria-hidden="true" />}
              />
            </h1>
            <motion.p
              key={`sub-${lang}`}
              initial={reduced ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
              className="mt-6 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.16em] text-paper"
            >
              <span className="h-px w-8 bg-signal" aria-hidden="true" />
              {t.hero.headlineSub}
            </motion.p>
            <motion.p
              key={`desc-${lang}`}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
              className="mt-6 max-w-[34rem] text-[15px] leading-relaxed text-paper/65"
            >
              {t.hero.description}
            </motion.p>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <MagneticButton
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('projects')
                }}
                variant="signal"
                icon={<ArrowDownRight size={16} aria-hidden />}
              >
                {t.hero.explore}
              </MagneticButton>
              <MagneticButton onClick={openCv} variant="ghost" icon={<FileText size={15} aria-hidden />}>
                {t.hero.cv}
              </MagneticButton>
            </motion.div>
          </div>

          {/* Ficha técnica */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
            className="col-span-12 mx-auto w-full max-w-[460px] md:col-span-8 md:col-start-3 lg:col-span-5 lg:col-start-8 lg:max-w-none xl:col-span-4 xl:col-start-9"
          >
            <IdCard />
          </motion.div>
        </motion.div>
      </div>

      {/* Ticker del stack */}
      <div className="relative border-y border-paper/10 bg-ink-2/60">
        <div className="flex items-stretch">
          <span className="hidden shrink-0 items-center gap-2 border-r border-paper/10 bg-ink px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60 md:flex">
            <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
            {t.hero.ticker}
          </span>
          <Marquee duration={55} className="mask-x flex-1" label={t.hero.ticker}>
            <ul className="flex">
              {technologies.map((tech) => (
                <li key={tech.id} className="group flex items-center gap-2.5 border-r border-paper/10 px-6 py-3.5 font-mono text-[12px] text-paper/70 transition-colors hover:text-paper">
                  <span className="inline-flex transition-colors" style={{ color: brandColor(tech, 'dark') }}>
                    <TechIcon tech={tech} className="h-4 w-4" />
                  </span>
                  {tech.name}
                </li>
              ))}
            </ul>
          </Marquee>
        </div>
      </div>
    </section>
  )
}
