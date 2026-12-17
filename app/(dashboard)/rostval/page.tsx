import { VOICE_OPTIONS, VOICE_SAMPLE_TEXT, DEMO_VOICE_ID } from '@/lib/voices'

// Intern sida: lyssna på samma testmening med varje kandidatröst.
// Proverna är förgenererade (eleven_flash_v2_5, samma modell som telefonagenterna
// brukar köra), så sidan kostar inga krediter att besöka.
export const metadata = { title: 'Röstval – Loopr', robots: { index: false } }

export default function RostvalPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold mb-2">Röstval</h1>
      <p className="text-sm opacity-70 mb-6">
        Samma mening med varje röst. Lyssna gärna i telefonhögtalare eller med hörlurar på låg volym,
        så som kunderna hör den.
      </p>
      <blockquote className="text-sm italic border-l-2 pl-3 mb-8 opacity-80">{VOICE_SAMPLE_TEXT}</blockquote>
      <ul className="space-y-6">
        {VOICE_OPTIONS.map(v => (
          <li key={v.id} className="rounded-xl border border-white/10 p-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-medium">{v.name}</h2>
              {v.id === DEMO_VOICE_ID && <span className="text-xs opacity-60">används i demot nu</span>}
            </div>
            <p className="text-sm opacity-70 mb-3">{v.note}</p>
            <audio controls preload="none" src={`/api/admin/rostprov/${v.id}`} className="w-full" />
            <p className="text-xs opacity-50 mt-2">Röst-id: {v.id}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
