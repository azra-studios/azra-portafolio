import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/**
 * Smooth scrolling con Lenis, sincronizado con GSAP ScrollTrigger.
 * Se desactiva por completo con `prefers-reduced-motion`. Nunca secuestra el
 * scroll: solo suaviza el desplazamiento nativo.
 */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const instance = new Lenis({ duration: 1.05, smoothWheel: true, anchors: false })
    lenis = instance
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [enabled])
}

/** Desplaza a una sección por id respetando el modo de movimiento. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.2 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  // Mueve el foco para usuarios de teclado y lectores de pantalla
  window.setTimeout(() => {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }, lenis ? 900 : 300)
  history.replaceState(null, '', `#${id}`)
}

let locks = 0

/** Bloquea el scroll del documento (modales). Admite bloqueos anidados. */
export function setScrollLocked(locked: boolean) {
  locks = Math.max(0, locks + (locked ? 1 : -1))
  const isLocked = locks > 0
  if (lenis) {
    if (isLocked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = isLocked ? 'hidden' : ''
}
