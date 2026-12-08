import { useEffect } from 'react'
import { useMotionValue, useSpring, type MotionValue } from 'motion/react'

/**
 * Posición normalizada del cursor (-1 a 1) suavizada con spring.
 * Desactivada en dispositivos táctiles o con movimiento reducido.
 */
export function usePointerParallax(enabled: boolean): { x: MotionValue<number>; y: MotionValue<number> } {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.6 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.6 })

  useEffect(() => {
    if (!enabled || !window.matchMedia('(pointer: fine)').matches) {
      rawX.set(0)
      rawY.set(0)
      return
    }
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, rawX, rawY])

  return { x, y }
}
