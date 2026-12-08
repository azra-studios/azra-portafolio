import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { Project } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { ProjectLogo } from './ProjectLogo'
import { ScreenGallery } from './ScreenGallery'
import { TechList } from './TechList'
import { Modal } from './Modal'
import { Pending } from './Pending'
import { ProjectPreview } from './ProjectPreview'

type Props = { project: Project | null; onClose: () => void }

function Row({ label, children, index }: { label: string; children: React.ReactNode; index: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 + Number(index) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-12 gap-x-6 gap-y-3 border-t border-ink/15 py-6"
    >
      <div className="col-span-12 flex gap-3 md:col-span-4">
        <span className="eyebrow text-signal">{index.padStart(2, '0')}</span>
        <h3 className="eyebrow text-mute-ink">{label}</h3>
      </div>
      <div className="col-span-12 md:col-span-8">{children}</div>
    </motion.div>
  )
}

/** Caso de estudio en panel modal. Muestra únicamente información confirmada. */
export function CaseStudy({ project: incoming, onClose }: Props) {
  const { t, l, ll } = useLanguage()
  // Conserva el último proyecto para que la animación de salida no quede vacía
  const last = useRef<Project | null>(null)
  if (incoming) last.current = incoming
  const project = incoming ?? last.current
  const titleId = 'case-study-title'

  return (
    <Modal open={!!incoming} onClose={onClose} labelledBy={titleId}>
      {project && (
        <article className="container-azra pb-20 pt-10 md:pt-14">
          <header className="grid grid-cols-12 gap-6 pb-10">
            <div className="col-span-12 flex flex-wrap items-center gap-3 pr-14">
              <span className="eyebrow text-mute-ink">{t.caseStudy.label}</span>
              <span className="h-px w-8 bg-ink/25" />
              <span className="eyebrow">{l(project.category)}</span>
              <span
                className={`eyebrow inline-flex items-center gap-2 border px-2 py-1 ${
                  project.status === 'live' ? 'border-ink/20' : 'border-signal text-signal'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${project.status === 'live' ? 'bg-emerald-600' : 'bg-signal'}`} />
                {project.status === 'live' ? t.projects.live : t.projects.inDev}
              </span>
            </div>
            <div className="col-span-12 flex items-end gap-5 lg:col-span-9">
              <ProjectLogo project={project} size={72} className="hidden sm:inline-flex" />
              <h2 id={titleId} className="display-xl">
                {project.name}
              </h2>
            </div>
            <div className="col-span-12 flex items-end lg:col-span-3 lg:justify-end">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border-b-2 border-ink pb-1 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors hover:border-signal hover:text-signal"
              >
                {t.caseStudy.visit} {project.domain}
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                <span className="sr-only"> ({t.a11y.external})</span>
              </a>
            </div>
          </header>

          {project.status === 'in-development' && (
            <p className="mb-8 border-l-2 border-signal bg-ink/[0.04] px-4 py-3 text-sm leading-relaxed text-ink/80">{t.caseStudy.devNotice}</p>
          )}

          {/* Medios */}
          <div className="mb-12">
            {project.images?.length ? (
              <ScreenGallery images={project.images} name={project.name} domain={project.domain} />
            ) : (
              <figure>
                <ProjectPreview
                  url={project.url}
                  name={project.name}
                  domain={project.domain}
                  eager
                  showVisit
                  tone="dark"
                  className="aspect-[16/10] w-full border border-ink/15"
                />
                <figcaption className="eyebrow mt-3 text-mute-ink">{t.caseStudy.preview}</figcaption>
              </figure>
            )}
          </div>

          <Row index="1" label={t.caseStudy.description}>
            <p className="max-w-3xl font-display text-[clamp(1.25rem,2.2vw,2rem)] font-medium leading-snug tracking-tight [font-stretch:92%]">{l(project.description)}</p>
          </Row>

          <Row index="2" label={t.caseStudy.goal}>
            {project.goal ? <p className="max-w-2xl text-[15px] leading-relaxed text-ink/80">{l(project.goal)}</p> : <Pending field="goal" />}
          </Row>

          <Row index="3" label={t.caseStudy.role}>
            {project.role ? <p className="max-w-2xl text-[15px] leading-relaxed text-ink/80">{l(project.role)}</p> : <Pending field="role" />}
          </Row>

          <Row index="4" label={t.caseStudy.stack}>
            {project.stack.length ? (
              <TechList ids={project.stack} tone="light" />
            ) : (
              <Pending field="stack" />
            )}
          </Row>

          <Row index="5" label={project.status === 'in-development' ? t.caseStudy.modules : t.caseStudy.visibleFeatures}>
            {project.features ? (
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {ll(project.features).map((f, i) => (
                  <li key={f} className="flex items-baseline gap-3 border-b border-ink/10 py-2.5 text-[15px]">
                    <span className="font-mono text-[10px] text-mute-ink">{String(i + 1).padStart(2, '0')}</span>
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <Pending field="features" />
            )}
          </Row>
        </article>
      )}
    </Modal>
  )
}
