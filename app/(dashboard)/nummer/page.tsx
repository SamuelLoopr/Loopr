'use client'

import { useEffect, useState } from 'react'
import type { AdminNumberRow } from '@/app/api/admin/numbers/route'

// Admin: alla nummer, vart de går och om de mår bra. Bara läsning — sidan har
// inga knappar som ändrar något hos 46elks, ElevenLabs eller i agents.

export default function NummerPage() {
  const [rows, setRows] = useState<AdminNumberRow[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [elRead, setElRead] = useState(true)

  useEffect(() => {
    fetch('/api/admin/numbers', { cache: 'no-store' })
      .then(async res => {
        const body = await res.json().catch(() => null)
        if (!res.ok) { setError(body?.error ?? 'Kunde inte hämta numren.'); return }
        setRows(body.rows)
        setElRead(body.elevenLabsRead)
      })
      .catch(() => setError('Ingen kontakt med servern.'))
  }, [])

  const when = (iso: string | null) =>
    iso ? new Date(iso).toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm', dateStyle: 'short', timeStyle: 'short' }) : '–'

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl font-bold text-white mb-1">Nummer</h1>
      <p className="text-sm text-white/50 mb-6">Alla nummer, vilken agent de går till och status. Bara läsning. Numren visas med de fyra sista siffrorna.</p>

      {!elRead && rows && (
        <p className="mb-4 text-sm text-amber-300">ElevenLabs kunde inte läsas: agent, röst och modell kan saknas.</p>
      )}
      {error && <p className="text-red-400">{error}</p>}
      {!rows && !error && <p className="text-white/50">Hämtar…</p>}

      {rows && (
        <div className="rounded-lg p-4 overflow-x-auto" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-white/50">
                <tr>
                  {['Status', 'Nummer', 'Agent', 'ElevenLabs-agent', 'Röst', 'Modell', 'Senaste samtal', 'Samtal 7 d', 'Fel 7 d'].map(h => (
                    <th key={h} className="py-2 pr-4 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-white/10 text-white/90 align-top">
                    <td className="py-2 pr-4">
                      <span className="inline-flex items-center gap-2" title={r.problems.join(', ') || 'Inga problem'}>
                        <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${r.ok ? 'bg-green-500' : 'bg-red-500'}`} />
                        {r.ok ? 'OK' : r.problems.join(', ')}
                      </span>
                    </td>
                    <td className="py-2 pr-4 font-mono whitespace-nowrap">{r.number}</td>
                    <td className="py-2 pr-4">{r.agentName ?? '–'}</td>
                    <td className="py-2 pr-4">{r.elevenLabsAgent ?? '–'}</td>
                    <td className="py-2 pr-4">{r.voice ?? '–'}</td>
                    <td className="py-2 pr-4 font-mono">{r.model ?? '–'}</td>
                    <td className="py-2 pr-4 whitespace-nowrap">{when(r.lastCallAt)}</td>
                    <td className="py-2 pr-4">{r.calls7d}</td>
                    <td className={`py-2 pr-4 ${r.errors7d > 0 ? 'text-red-400 font-semibold' : ''}`}>{r.errors7d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
