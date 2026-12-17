'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import s from './v2.module.css'
import { BOOKING_HREF, SALES_PHONE_DISPLAY, SALES_PHONE_TEL } from '../site/config'

// "Testa med din egen hemsida". Turnstile laddas först när besökaren börjar
// använda formuläret, så att startsidan inte betalar för skriptet.
// Cloudflares testnyckel (alltid godkänd) används om ingen riktig finns,
// vilket bara servern accepterar utanför produktion.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string
      reset: (id?: string) => void
      remove: (id?: string) => void
    }
  }
}

type Status = 'idle' | 'loading' | 'connecting' | 'live' | 'done'
type Line = { who: 'ai' | 'user'; text: string }

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const el = document.createElement('script')
    el.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    el.async = true
    el.onload = () => resolve()
    el.onerror = () => reject(new Error('turnstile'))
    document.head.appendChild(el)
  })
}

export function DemoSite() {
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [company, setCompany] = useState('')
  const [mode, setMode] = useState<'listening' | 'speaking'>('listening')
  const [lines, setLines] = useState<Line[]>([])
  const [left, setLeft] = useState(0)
  const tokenRef = useRef('')
  const widgetRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const convRef = useRef<{ endSession: () => Promise<void> } | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const prepareTurnstile = useCallback(async () => {
    if (widgetId.current || !widgetRef.current) return
    try {
      await loadTurnstile()
      if (!window.turnstile || widgetId.current) return
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: SITE_KEY,
        size: 'flexible',
        appearance: 'interaction-only',
        language: 'sv',
        callback: (t: string) => (tokenRef.current = t),
        'expired-callback': () => (tokenRef.current = ''),
      })
    } catch {
      setError('Robotkontrollen kunde inte laddas. Ladda om sidan, eller ring oss i stället.')
    }
  }, [])

  const stop = useCallback(async () => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = null
    const c = convRef.current
    convRef.current = null
    if (c) await c.endSession().catch(() => {})
    setStatus(prev => (prev === 'idle' ? 'idle' : 'done'))
  }, [])

  useEffect(() => () => { void stop() }, [stop])

  async function start(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLines([])
    await prepareTurnstile()
    if (!tokenRef.current) {
      // Turnstile kan behöva en sekund i bakgrunden.
      await new Promise(r => setTimeout(r, 1200))
    }
    if (!tokenRef.current) {
      setError('Robotkontrollen är inte klar än. Vänta en sekund och försök igen.')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/demo-site', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url, turnstileToken: tokenRef.current }),
      })
      tokenRef.current = ''
      if (widgetId.current) window.turnstile?.reset(widgetId.current)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Något gick fel.')
      setCompany(data.company || '')
      setStatus('connecting')
      await navigator.mediaDevices.getUserMedia({ audio: true })
      const { Conversation } = await import('@elevenlabs/client')
      const voiceOk = typeof data.voiceId === 'string' && /^[a-zA-Z0-9]{18,24}$/.test(data.voiceId)
      const conv = await Conversation.startSession({
        signedUrl: data.signedUrl,
        overrides: {
          agent: { prompt: { prompt: data.prompt }, firstMessage: data.welcomeMessage, language: 'sv' },
          ...(voiceOk ? { tts: { voiceId: data.voiceId } } : {}),
        },
        onConnect: () => {
          setStatus('live')
          const max = Number(data.maxSeconds) || 120
          setLeft(max)
          const t0 = Date.now()
          timerRef.current = setInterval(() => {
            const rest = max - Math.floor((Date.now() - t0) / 1000)
            setLeft(Math.max(0, rest))
            if (rest <= 0) void stop()
          }, 500)
        },
        onDisconnect: () => void stop(),
        onError: () => {
          setError('Samtalet bröts. Försök igen, eller ring oss.')
          void stop()
        },
        onMessage: ({ message, source }: { message: string; source: 'user' | 'ai' }) =>
          setLines(prev => [...prev.slice(-7), { who: source, text: message }]),
        onModeChange: ({ mode }: { mode: 'listening' | 'speaking' }) => setMode(mode),
      })
      convRef.current = conv
    } catch (err) {
      const msg = err instanceof Error ? err.message : ''
      setError(
        /Permission|NotAllowed|getUserMedia/i.test(msg)
          ? 'Webbläsaren behöver tillgång till mikrofonen för att du ska kunna prata.'
          : msg || 'Något gick fel. Försök igen.',
      )
      setStatus('idle')
    }
  }

  const busy = status === 'loading' || status === 'connecting'
  const live = status === 'live'
  const mm = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`

  return (
    <div className={s.demoCard}>
      {!live && (
        <form className={s.demoForm} onSubmit={start}>
          <label htmlFor="demo-url" className={s.demoLabel}>Er webbadress</label>
          <div className={s.demoRow}>
            <input
              id="demo-url"
              name="url"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="exempel.se"
              required
              maxLength={300}
              value={url}
              onFocus={prepareTurnstile}
              onChange={e => setUrl(e.target.value)}
              disabled={busy}
            />
            <button type="submit" className={`${s.btn} ${s.btnPrimary}`} disabled={busy || !url.trim()}>
              {status === 'loading' ? 'Läser er webbplats…' : status === 'connecting' ? 'Kopplar upp…' : 'Starta demon'}
            </button>
          </div>
          <div ref={widgetRef} className={s.turnstile} />
          <p className={s.demoFine}>
            Vi läser startsidan och högst tre undersidor. Inget om er webbplats sparas längre än 24 timmar.
            Demon är högst två minuter och du behöver en mikrofon.
          </p>
        </form>
      )}

      {(live || status === 'done') && (
        <div className={s.demoLive} aria-live="polite">
          <div className={s.demoHead}>
            <span className={`${s.liveDot} ${live ? s.liveOn : ''}`} aria-hidden="true" />
            <strong>{live ? `Du pratar med receptionisten för ${company || 'ert företag'}` : 'Demon är slut'}</strong>
            {live && <span className={s.demoTimer} aria-label={`${mm} kvar`}>{mm}</span>}
          </div>
          <div className={`${s.orb} ${live && mode === 'speaking' ? s.orbTalk : ''}`} aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => <span key={i} />)}
          </div>
          <ul className={s.demoLines}>
            {lines.map((l, i) => (
              <li key={i} className={l.who === 'ai' ? s.lineAi : s.lineUser}>{l.text}</li>
            ))}
          </ul>
          {live ? (
            <button type="button" className={`${s.btn} ${s.btnGhost}`} onClick={() => void stop()}>Avsluta samtalet</button>
          ) : (
            <div className={s.actions}>
              <a className={`${s.btn} ${s.btnPrimary}`} href={BOOKING_HREF}>Boka 15 min</a>
              <button type="button" className={`${s.btn} ${s.btnGhost}`} onClick={() => setStatus('idle')}>Prova igen</button>
            </div>
          )}
        </div>
      )}

      {error && <p className={s.demoError} role="alert">{error}</p>}
      <p className={s.demoAlt}>
        Hellre telefon? Ring <a href={`tel:${SALES_PHONE_TEL}`}>{SALES_PHONE_DISPLAY}</a> och prata med Looprs egen receptionist.
      </p>
    </div>
  )
}
