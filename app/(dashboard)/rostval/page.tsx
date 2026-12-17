import { fetchSwedishVoices } from '@/lib/voice-library'
import RostLista from './RostLista'

// Intern sida (bakom inloggning): alla svenska röster i ElevenLabs
// röstbibliotek med deras färdiga förhandslyssning. Inget ljud genereras.
export const metadata = { title: 'Röstval – Loopr', robots: { index: false } }
// Renderas vid besök (inte vid build), så ett tillfälligt fel aldrig cachas.
export const dynamic = 'force-dynamic'
// Första hämtningen av ~28 sidor tar ~25 s; därefter cachat i ett dygn.
export const maxDuration = 60

export default async function RostvalPage() {
  let voices
  try {
    voices = await fetchSwedishVoices()
  } catch (e) {
    return <p className="text-sm">Kunde inte hämta röstbiblioteket: {(e as Error).message}</p>
  }
  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-semibold mb-2">Röstval</h1>
      <p className="text-sm opacity-70 mb-6">
        {voices.length} svenska röster från ElevenLabs röstbibliotek. Förhandslyssningen är ElevenLabs egen
        och kostar inga krediter. ”Välj” sparar bara i din lista i den här webbläsaren – ingen agent ändras.
      </p>
      <RostLista voices={voices} />
    </div>
  )
}
