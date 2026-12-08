import type { CSSProperties, ReactNode } from 'react'
import { useMotionPrefs } from '../hooks/useMotionPrefs'

type Props = {
  children: ReactNode
  /** Duración de un ciclo completo en segundos. */
  duration?: number
  reverse?: boolean
  pauseOnHover?: boolean
  className?: string
  trackClassName?: string
  label?: string
}

/**
 * Marquee infinito con CSS (transform). El contenido se duplica una vez
 * (copia oculta para lectores de pantalla) y la pista se desplaza -50%.
 */
export function Marquee({ children, duration = 40, reverse = false, pauseOnHover = true, className = '', trackClassName = '', label }: Props) {
  const { paused } = useMotionPrefs()
  return (
    <div
      className={`marquee-root overflow-hidden ${className}`}
      data-paused={paused}
      data-hover-pause={pauseOnHover}
      role={label ? 'region' : undefined}
      aria-label={label}
    >
      <div
        className={`marquee-track flex w-max ${trackClassName}`}
        style={{ '--marquee-duration': `${duration}s`, '--marquee-direction': reverse ? 'reverse' : 'normal' } as CSSProperties}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  )
}
