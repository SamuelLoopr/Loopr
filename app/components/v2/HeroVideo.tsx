'use client'

import { useEffect, useRef, useState } from 'react'
import { HERO_VIDEO_SOUND } from '../site/config'
import s from './v2.module.css'

// Filmen under hero (byggd i /video med Remotion). Påhittat företag och samtal.
//
// Laddas först när sidan är klar och webbläsaren är ledig, så den inte
// påverkar LCP. Fram till dess, och alltid vid prefers-reduced-motion,
// visas bara posterbilden. Under 960 px används mobilversionen (4:5).

const MOBILE = '(max-width: 959px)'

const DEFAULT_LABEL = 'Film: en kund ringer Rörfirman, den digitala receptionisten svarar, ärendet kommer på mejl och syns i översikten. Exemplet är påhittat.'

/** `name` väljer filerna i public/video: hero, tandvard eller bemanning. */
export default function HeroVideo({ name = 'hero', label = DEFAULT_LABEL }: { name?: string; label?: string } = {}) {
  const [variant, setVariant] = useState<'desktop' | 'mobile' | null>(null)
  const [muted, setMuted] = useState(true)
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mq = window.matchMedia(MOBILE)
    let started = false
    const pick = () => { setVariant(mq.matches ? 'mobile' : 'desktop'); setMuted(true) }
    const start = () => { started = true; pick() }
    // Byter version om fönstret går över eller under 960 px.
    const onChange = () => { if (started) pick() }
    const idle = () => ('requestIdleCallback' in window ? window.requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 1200))
    if (document.readyState === 'complete') idle()
    else window.addEventListener('load', idle, { once: true })
    mq.addEventListener('change', onChange)
    return () => { window.removeEventListener('load', idle); mq.removeEventListener('change', onChange) }
  }, [])

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted) v.play().catch(() => {})
  }

  return (
    <figure className={s.heroVideo} aria-label={label}>
      <picture>
        <source media={MOBILE} srcSet={`/video/${name}-mobile-poster.webp`} type="image/webp" />
        <img src={`/video/${name}-desktop-poster.webp`} alt="" width={1920} height={1080} fetchPriority={name === 'hero' ? 'high' : 'low'} loading={name === 'hero' ? undefined : 'lazy'} />
      </picture>
      {variant && (
        <video key={variant} ref={ref} autoPlay muted loop playsInline preload="auto" poster={`/video/${name}-${variant}-poster.webp`} aria-hidden="true">
          <source src={`/video/${name}-${variant}.webm`} type="video/webm" />
          <source src={`/video/${name}-${variant}.mp4`} type="video/mp4" />
        </video>
      )}
      {variant && HERO_VIDEO_SOUND && (
        <button type="button" className={s.heroVideoSound} onClick={toggleSound} aria-pressed={!muted}>
          {muted ? 'Slå på ljud' : 'Stäng av ljud'}
        </button>
      )}
    </figure>
  )
}
