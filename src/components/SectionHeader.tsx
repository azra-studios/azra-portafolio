import { motion } from 'motion/react'
import { RevealText } from './RevealText'
import { useLanguage } from '../hooks/useLanguage'

export const SECTION_TOTAL = 6

type Props = {
  index: string
  eyebrow: string
  titleA: string
  titleB: string
  intro?: string
  tone?: 'dark' | 'light'
  id?: string
  aside?: React.ReactNode
}

/**
 * Cabecera de "hoja técnica": barra con índice y número de hoja, titular
 * condensado en mayúsculas y entrada alineada a la base.
 */
export function SectionHeader({ index, eyebrow, titleA, titleB, intro, tone = 'dark', id, aside }: Props) {
  const { lang } = useLanguage()
  const muted = tone === 'dark' ? 'text-mute' : 'text-mute-ink'
  const line = tone === 'dark' ? 'bg-paper/15' : 'bg-ink/15'
  return (
    <header>
      <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em]">
        <span className="bg-signal px-1.5 py-0.5 text-paper">§{index}</span>
        <span className={tone === 'dark' ? 'text-paper' : 'text-ink'}>{eyebrow}</span>
        <motion.span
          className={`h-px flex-1 origin-left ${line}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className={`hidden sm:inline ${muted}`}>
          {lang === 'es' ? 'Hoja' : 'Sheet'} {index}/{String(SECTION_TOTAL).padStart(2, '0')}
        </span>
      </div>
      <div className="mt-8 grid grid-cols-12 items-end gap-x-6 gap-y-8 md:mt-10">
        <RevealText
          key={lang + titleA}
          id={id}
          className="display-lg col-span-12 lg:col-span-8"
          lines={[{ text: titleA }, { text: titleB, className: muted }]}
        />
        {(intro || aside) && (
          <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
            {intro && (
              <motion.p
                key={lang}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={`max-w-md text-[15px] leading-relaxed ${muted}`}
              >
                {intro}
              </motion.p>
            )}
            {aside}
          </div>
        )}
      </div>
    </header>
  )
}
