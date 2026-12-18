'use client'
import { useState } from 'react'
import s from './v2.module.css'

// Formuläret för "Få en gratis demo med eget nummer". Skickar till
// /api/demo-request, som sparar en lead i CRM:et och mejlar Loopr.
export default function DemoRequestForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setState('sending')
    setError('')
    try {
      const res = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(f.entries())),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Något gick fel. Försök igen eller ring oss.')
      setState('done')
    } catch (err) {
      setError((err as Error).message)
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p className={s.formDone} role="status">
        Tack! Vi bygger er demo och hör av oss med ert demonummer.
      </p>
    )
  }

  return (
    <form className={s.form} onSubmit={submit} noValidate={false}>
      <label>
        <span>Namn</span>
        <input name="name" required maxLength={80} autoComplete="name" />
      </label>
      <label>
        <span>Företag</span>
        <input name="company" required maxLength={120} autoComplete="organization" />
      </label>
      <label>
        <span>Telefon</span>
        <input name="phone" required type="tel" maxLength={20} autoComplete="tel" inputMode="tel" />
      </label>
      <label>
        <span>Bransch</span>
        <input name="industry" required maxLength={80} placeholder="T.ex. VVS, städ, tandläkare" />
      </label>
      {/* Fälla för robotar: osynlig för människor, ska lämnas tom. */}
      <label className={s.hp} aria-hidden="true">
        <span>Webbplats</span>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className={`${s.btn} ${s.btnPrimary}`} type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Skickar…' : 'Få en gratis demo'}
      </button>
      {error && <p className={s.formError} role="alert">{error}</p>}
      <p className={s.note}>
        Vi använder uppgifterna bara för att bygga er demo och kontakta er om den. Läs mer i{' '}
        <a href="/integritetspolicy">integritetspolicyn</a>.
      </p>
    </form>
  )
}
