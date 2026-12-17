'use client'
import { useEffect, useMemo, useState } from 'react'
import type { LibraryVoice } from '@/lib/voice-library'

const USE_CASE: Record<string, string> = {
  conversational: 'Samtal',
  narrative_story: 'Berättande',
  social_media: 'Sociala medier',
  informative_educational: 'Informativ',
  advertisement: 'Reklam',
  entertainment_tv: 'Underhållning',
  characters_animation: 'Karaktärer',
  '': 'Okänt',
}
const GENDER: Record<string, string> = { female: 'Kvinna', male: 'Man', neutral: 'Neutral' }
const KEY = 'loopr-rostval-valda'
const STEP = 50

export default function RostLista({ voices }: { voices: LibraryVoice[] }) {
  const [useCase, setUseCase] = useState('conversational-first')
  const [gender, setGender] = useState('')
  const [q, setQ] = useState('')
  const [shown, setShown] = useState(STEP)
  const [picked, setPicked] = useState<{ id: string; name: string }[]>([])

  useEffect(() => {
    try { setPicked(JSON.parse(localStorage.getItem(KEY) || '[]')) } catch { /* tom lista */ }
  }, [])
  const save = (next: { id: string; name: string }[]) => {
    setPicked(next)
    localStorage.setItem(KEY, JSON.stringify(next))
  }
  const toggle = (v: LibraryVoice) =>
    save(picked.some(p => p.id === v.id) ? picked.filter(p => p.id !== v.id) : [...picked, { id: v.id, name: v.name }])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return voices
      .filter(v => (useCase === 'conversational-first' || useCase === '' ? true : v.useCase === useCase))
      .filter(v => !gender || v.gender === gender)
      .filter(v => !s || `${v.name} ${v.description} ${v.accent}`.toLowerCase().includes(s))
      .sort((a, b) => {
        if (useCase === 'conversational-first') {
          const d = Number(b.useCase === 'conversational') - Number(a.useCase === 'conversational')
          if (d) return d
        }
        return b.usage1y - a.usage1y
      })
  }, [voices, useCase, gender, q])

  return (
    <>
      {picked.length > 0 && (
        <div className="rounded-xl border border-white/10 p-4 mb-6">
          <h2 className="font-medium mb-2">Mina val ({picked.length})</h2>
          <ul className="text-sm space-y-1">
            {picked.map(p => (
              <li key={p.id} className="flex justify-between gap-4">
                <span>{p.name} <span className="opacity-50">({p.id})</span></span>
                <button className="underline opacity-70" onClick={() => save(picked.filter(x => x.id !== p.id))}>Ta bort</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mb-4 text-sm">
        <select value={useCase} onChange={e => { setUseCase(e.target.value); setShown(STEP) }} className="rounded border border-white/20 bg-transparent px-2 py-1">
          <option value="conversational-first">Alla, samtal först</option>
          <option value="">Alla</option>
          {Object.entries(USE_CASE).filter(([k]) => k).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <select value={gender} onChange={e => { setGender(e.target.value); setShown(STEP) }} className="rounded border border-white/20 bg-transparent px-2 py-1">
          <option value="">Alla kön</option>
          <option value="female">Kvinna</option>
          <option value="male">Man</option>
          <option value="neutral">Neutral</option>
        </select>
        <input value={q} onChange={e => { setQ(e.target.value); setShown(STEP) }} placeholder="Sök namn, beskrivning, dialekt" className="flex-1 min-w-48 rounded border border-white/20 bg-transparent px-2 py-1" />
        <span className="self-center opacity-60">{list.length} röster</span>
      </div>

      <ul className="space-y-4">
        {list.slice(0, shown).map(v => {
          const isPicked = picked.some(p => p.id === v.id)
          return (
            <li key={v.id} className="rounded-xl border border-white/10 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-medium">{v.name}</h2>
                  <p className="text-xs opacity-60">
                    {GENDER[v.gender] ?? v.gender} · {USE_CASE[v.useCase] ?? v.useCase}
                    {v.accent ? ` · ${v.accent}` : ''}{v.age ? ` · ${v.age.replace('_', ' ')}` : ''}
                    {' · '}{(v.usage1y / 1e6).toFixed(1)} M tecken senaste året
                  </p>
                </div>
                <button
                  onClick={() => toggle(v)}
                  className={`shrink-0 rounded-full px-3 py-1 text-sm border ${isPicked ? 'bg-violet-600 border-violet-600 text-white' : 'border-white/30'}`}
                >
                  {isPicked ? 'Vald ✓' : 'Välj'}
                </button>
              </div>
              {v.description && <p className="text-sm opacity-75 my-2">{v.description}</p>}
              <audio controls preload="none" src={v.previewUrl} className="w-full" />
            </li>
          )
        })}
      </ul>
      {shown < list.length && (
        <button onClick={() => setShown(shown + STEP)} className="mt-6 rounded-full border border-white/30 px-4 py-2 text-sm">
          Visa fler ({list.length - shown} kvar)
        </button>
      )}
    </>
  )
}
