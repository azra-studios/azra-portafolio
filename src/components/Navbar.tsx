import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Menu, Pause, Play, X } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { useMotionPrefs } from '../hooks/useMotionPrefs'
import { scrollToId } from '../hooks/useSmoothScroll'
import { setScrollLocked } from '../hooks/useSmoothScroll'
import { LanguageToggle } from './LanguageToggle'
import { AzraMark } from './AzraMark'

export const NAV_ITEMS = ['projects', 'stack', 'areas', 'services', 'about', 'contact'] as const
export type NavId = (typeof NAV_ITEMS)[number]

/** Isotipo + logotipo tipográfico. Al pasar el cursor, una copia roja se desplaza (glitch sutil). */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`group/logo inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative inline-block h-[22px] w-[36px]">
        <AzraMark title="" aria-hidden="true" className="absolute inset-0 h-full w-full text-signal opacity-0 transition-all duration-300 group-hover/logo:-translate-x-[2px] group-hover/logo:translate-y-[1px] group-hover/logo:opacity-100" />
        <AzraMark title="" aria-hidden="true" className="relative h-full w-full" />
      </span>
      <span className="inline-flex origin-left scale-y-[1.12] items-baseline gap-[0.28em] whitespace-nowrap font-[family-name:var(--font-brand)] text-[1.32rem] uppercase leading-none tracking-[0.03em]" aria-label="Azra Studios">
        <span className="text-signal" aria-hidden="true">Azra</span>
        <span aria-hidden="true">Studios</span>
      </span>
    </span>
  )
}

function useActiveSection() {
  const [active, setActive] = useState<string>('')
  useEffect(() => {
    const els = ['top', ...NAV_ITEMS].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export function Navbar() {
  const { t } = useLanguage()
  const { paused, setPaused, reduced } = useMotionPrefs()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    setScrollLocked(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    window.setTimeout(() => scrollToId(id), open ? 250 : 0)
  }

  return (
    <>
      <a href="#main" className="sr-only-focusable left-4 top-4 bg-signal px-4 py-2 font-mono text-xs uppercase tracking-widest text-paper">
        {t.a11y.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-paper transition-[background-color,border-color] duration-500 ${
          scrolled ? 'border-b border-paper/10 bg-ink/95' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="container-azra flex h-16 items-center justify-between gap-6 md:h-[72px]" aria-label="Principal">
          <a href="#top" onClick={go('top')} aria-label="Azra Studios — inicio">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={go(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className="group relative flex items-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60 transition-colors hover:text-paper aria-[current=true]:text-paper"
                >
                  <span
                    className={`h-1 w-1 bg-signal transition-transform duration-300 ${active === id ? 'scale-100' : 'scale-0 group-hover:scale-100'}`}
                    aria-hidden="true"
                  />
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                className="hidden h-9 w-9 items-center justify-center border border-paper/15 text-paper/70 transition-colors hover:border-paper hover:text-paper sm:flex"
                aria-label={paused ? t.a11y.playMotion : t.a11y.pauseMotion}
                aria-pressed={paused}
                title={paused ? t.a11y.playMotion : t.a11y.pauseMotion}
              >
                {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
              </button>
            )}
            <LanguageToggle />
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center border border-paper/15 lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            >
              {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
            </button>
          </div>
        </nav>
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-signal"
          style={{ scaleX: progress }}
          role="progressbar"
          aria-label={t.a11y.progress}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-24 text-paper lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          >
            <ul className="container-azra flex flex-col">
              {NAV_ITEMS.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-paper/10"
                >
                  <a href={`#${id}`} onClick={go(id)} className="display-md flex items-baseline gap-4 py-4">
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    {t.nav[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
            {!reduced && (
              <div className="container-azra mt-auto pb-10">
                <button
                  type="button"
                  onClick={() => setPaused(!paused)}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-paper/70"
                  aria-pressed={paused}
                >
                  {paused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}
                  {paused ? t.a11y.playMotion : t.a11y.pauseMotion}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
