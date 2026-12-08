import { motion } from 'motion/react'
import { createElement, type ElementType, type ReactNode } from 'react'
import { useMotionPrefs } from '../hooks/useMotionPrefs'

export type RevealLine = { text: string; className?: string }

type Props = {
  as?: ElementType
  lines: RevealLine[]
  className?: string
  /** Retraso inicial en segundos. */
  delay?: number
  /** Animar al montar en lugar de al entrar en el viewport (hero). */
  immediate?: boolean
  id?: string
  /** Elemento al final de la última línea (p. ej. un cursor). */
  suffix?: ReactNode
}

/**
 * Animación tipográfica por máscara: cada palabra emerge desde abajo de su
 * propia línea de recorte. Al cambiar de idioma el texto se vuelve a animar.
 */
export function RevealText({ as = 'h2', lines, className = '', delay = 0, immediate = false, id, suffix }: Props) {
  const { reduced } = useMotionPrefs()
  const label = lines.map((l) => l.text).join(' ')

  if (reduced) {
    return createElement(
      as,
      { className, id },
      lines.map((line, i) => (
        <span key={i} className={`block ${line.className ?? ''}`}>
          {line.text}
          {i === lines.length - 1 && suffix}
        </span>
      )),
    )
  }

  let wordIndex = 0
  return createElement(
    as,
    { className, id, 'aria-label': label },
    lines.map((line, li) => (
      <span key={`${li}-${line.text}`} className={`block ${line.className ?? ''}`} aria-hidden="true">
        {line.text.split(' ').map((word, wi) => {
          const index = wordIndex++
          return (
            <span key={wi} className="inline-block overflow-hidden pb-[0.08em] pt-[0.16em] align-bottom -mb-[0.08em] -mt-[0.16em]">
              <motion.span
                className="inline-block will-change-transform"
                initial={{ y: '108%', rotate: 4 }}
                {...(immediate
                  ? { animate: { y: '0%', rotate: 0 } }
                  : { whileInView: { y: '0%', rotate: 0 }, viewport: { once: true, margin: '0px 0px -12% 0px' } })}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: delay + index * 0.045 }}
              >
                {word}
              </motion.span>
              {wi < line.text.split(' ').length - 1 ? ' ' : ''}
            </span>
          )
        })}
        {li === lines.length - 1 && suffix}
      </span>
    )),
  )
}
