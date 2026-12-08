import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { setScrollLocked } from '../hooks/useSmoothScroll'
import { useLanguage } from '../hooks/useLanguage'

type Props = {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
  /** Variante de presentación. */
  variant?: 'sheet' | 'lightbox' | 'viewer'
}

/** Pila de modales abiertos: solo el superior responde al teclado. */
const stack: symbol[] = []

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

/** Diálogo accesible: trampa de foco, Escape, bloqueo de scroll y restauración del foco. */
export function Modal({ open, onClose, labelledBy, children, variant = 'sheet' }: Props) {
  const { t } = useLanguage()
  const panelRef = useRef<HTMLDivElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const token = Symbol('modal')
    stack.push(token)
    lastFocused.current = document.activeElement as HTMLElement
    setScrollLocked(true)
    const id = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus(), 50)

    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== token) return
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null)
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener('keydown', onKey, true)
      stack.splice(stack.indexOf(token), 1)
      setScrollLocked(false)
      lastFocused.current?.focus?.()
    }
  }, [open])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 ${variant === 'sheet' ? 'z-[60]' : 'z-[70]'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            data-lenis-prevent
            className={
              variant === 'sheet'
                ? 'absolute inset-x-0 bottom-0 top-[4vh] overflow-y-auto overscroll-contain bg-paper text-ink md:inset-x-[3vw] md:top-[5vh]'
                : variant === 'viewer'
                  ? 'absolute inset-0 flex flex-col overflow-hidden bg-ink text-paper md:inset-[2.5vh_2.5vw] md:border md:border-paper/15 md:shadow-2xl'
                  : 'absolute inset-[3vw] flex items-center justify-center'
            }
            initial={variant === 'sheet' ? { y: '6%', opacity: 0 } : { scale: 0.97, opacity: 0 }}
            animate={variant === 'sheet' ? { y: 0, opacity: 1 } : { scale: 1, opacity: 1 }}
            exit={variant === 'sheet' ? { y: '4%', opacity: 0 } : { scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {variant !== 'viewer' && (
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              className={`fixed z-10 flex h-11 w-11 items-center justify-center transition-colors ${
                variant === 'sheet'
                  ? 'right-4 top-[calc(4vh+1rem)] bg-ink text-paper hover:bg-signal md:right-[calc(3vw+1rem)] md:top-[calc(5vh+1rem)]'
                  : 'right-6 top-6 bg-paper text-ink hover:bg-signal hover:text-paper'
              }`}
              aria-label={t.a11y.close}
            >
              <X size={18} aria-hidden />
            </button>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
