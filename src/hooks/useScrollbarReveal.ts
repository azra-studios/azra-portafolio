import { useEffect } from 'react'

const EDGE = 22 // px desde el borde en los que se considera que el cursor "se acerca"
const HIDE_AFTER = 900 // ms tras el último scroll

function isScrollable(el: Element): boolean {
  if (el === document.documentElement) return el.scrollHeight > window.innerHeight
  const cs = getComputedStyle(el)
  const y = /(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight
  const x = /(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth
  return y || x
}

/**
 * Muestra la scrollbar (roja, delgada) solo mientras se hace scroll o cuando el
 * cursor se acerca a su borde. Marca el elemento con `data-scroll-show`.
 */
export function useScrollbarReveal() {
  useEffect(() => {
    const timers = new WeakMap<Element, number>()
    const near = new Set<Element>()

    const show = (el: Element) => el.setAttribute('data-scroll-show', '')
    const hide = (el: Element) => {
      if (!near.has(el)) el.removeAttribute('data-scroll-show')
    }

    const onScroll = (e: Event) => {
      const target = e.target === document ? document.documentElement : (e.target as Element)
      if (!(target instanceof Element)) return
      show(target)
      window.clearTimeout(timers.get(target))
      timers.set(target, window.setTimeout(() => hide(target), HIDE_AFTER))
    }

    let frame = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const current = new Set<Element>()
        // Página
        if (window.innerWidth - e.clientX <= EDGE) current.add(document.documentElement)
        // Contenedores con scroll bajo el cursor
        let el = document.elementFromPoint(e.clientX, e.clientY)
        while (el && el !== document.documentElement) {
          if (isScrollable(el)) {
            const r = el.getBoundingClientRect()
            if (r.right - e.clientX <= EDGE || r.bottom - e.clientY <= EDGE) current.add(el)
          }
          el = el.parentElement
        }
        near.forEach((n) => {
          if (!current.has(n)) {
            near.delete(n)
            hide(n)
          }
        })
        current.forEach((n) => {
          near.add(n)
          show(n)
        })
      })
    }

    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true })
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])
}
