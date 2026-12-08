import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useMediaQuery } from './useMediaQuery'

type MotionContextValue = {
  /** El sistema operativo pide reducir movimiento. */
  reduced: boolean
  /** El usuario pausó las animaciones continuas (marquees, autoplay, órbitas). */
  paused: boolean
  setPaused: (value: boolean) => void
}

const MotionContext = createContext<MotionContextValue | null>(null)

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [userPaused, setPaused] = useState(false)
  const paused = reduced || userPaused

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'paused' : 'running'
  }, [paused])

  const value = useMemo(() => ({ reduced, paused, setPaused }), [reduced, paused])
  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
}

export function useMotionPrefs() {
  const ctx = useContext(MotionContext)
  if (!ctx) throw new Error('useMotionPrefs debe usarse dentro de <MotionProvider>')
  return ctx
}
