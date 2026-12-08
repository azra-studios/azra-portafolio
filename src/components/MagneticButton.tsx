import { useRef, type ReactNode, type MouseEvent as ReactMouseEvent } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMotionPrefs } from '../hooks/useMotionPrefs'
import { useLanguage } from '../hooks/useLanguage'

type Variant = 'solid' | 'ghost' | 'signal' | 'ink'

type BaseProps = {
  children: ReactNode
  icon?: ReactNode
  variant?: Variant
  className?: string
  /** Intensidad del efecto magnético (px máximos). */
  strength?: number
}

type AsLink = BaseProps & { href: string; external?: boolean; download?: boolean | string; onClick?: (e: ReactMouseEvent) => void }
type AsButton = BaseProps & { href?: undefined; onClick?: (e: ReactMouseEvent) => void; type?: 'button' | 'submit'; disabled?: boolean }

const variants: Record<Variant, string> = {
  solid: 'bg-paper text-ink hover:bg-white',
  ghost: 'border border-current/30 text-current hover:border-current',
  signal: 'bg-signal text-paper hover:bg-[#f0333e]',
  ink: 'bg-ink text-paper hover:bg-ink-3',
}

/**
 * Botón con atracción magnética sutil hacia el cursor.
 * Forma rectangular con módulo de icono separado: lenguaje brutalista moderado.
 */
export function MagneticButton(props: AsLink | AsButton) {
  const { children, icon, variant = 'solid', className = '', strength = 10 } = props
  const { reduced } = useMotionPrefs()
  const { t } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })

  const onMove = (e: ReactMouseEvent) => {
    if (reduced || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set(((e.clientX - r.left) / r.width - 0.5) * strength * 2)
    y.set(((e.clientY - r.top) / r.height - 0.5) * strength)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  const cls = `group relative inline-flex select-none items-stretch font-mono text-[12px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`

  const inner = (
    <>
      <span className="flex items-center px-5 py-3.5">{children}</span>
      {icon && (
        <span className="relative flex w-12 items-center justify-center overflow-hidden border-l border-current/20">
          <span className="flex transition-transform duration-500 ease-[var(--ease-azra)] group-hover:translate-x-12">{icon}</span>
          <span className="absolute inset-0 flex -translate-x-12 items-center justify-center transition-transform duration-500 ease-[var(--ease-azra)] group-hover:translate-x-0">
            {icon}
          </span>
        </span>
      )}
    </>
  )

  if ('href' in props && props.href) {
    const { href, external, download, onClick } = props
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        style={{ x, y }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: typeof download === 'string' ? download : '' } : {})}
      >
        {inner}
        {external && <span className="sr-only"> ({t.a11y.external})</span>}
      </motion.a>
    )
  }

  const { onClick, type = 'button', disabled } = props as AsButton
  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={cls}
    >
      {inner}
    </motion.button>
  )
}
