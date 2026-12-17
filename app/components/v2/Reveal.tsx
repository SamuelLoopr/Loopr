'use client'

import { useEffect } from 'react'

// En enda IntersectionObserver för hela sidan: element med data-reveal får
// data-shown="1" när de kommer in i bild, och CSS sköter själva animationen.
// Med prefers-reduced-motion visas allt direkt (CSS:en animerar då inte heller).
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(el => (el.dataset.shown = '1'))
      return
    }
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).dataset.shown = '1'
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

/** Räknar upp till ett tal när det syns. Visar slutvärdet direkt utan animation. */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(`[data-count="${to}"]`)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    nodes.forEach(node => {
      if (reduce) return
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const dur = 1100
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur)
          const eased = 1 - Math.pow(1 - p, 3)
          node.textContent = `${Math.round(to * eased)}${suffix}`
          if (p < 1) requestAnimationFrame(tick)
        }
        node.textContent = `0${suffix}`
        requestAnimationFrame(tick)
      })
      io.observe(node)
    })
  }, [to, suffix])
  return (
    <span data-count={to}>
      {to}
      {suffix}
    </span>
  )
}
