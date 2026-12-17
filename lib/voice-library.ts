// Svenska röster i ElevenLabs röstbibliotek (shared voices). Bara läsning av
// metadata och färdiga förhandslyssningar (preview_url): kostar inga krediter.
export interface LibraryVoice {
  id: string
  name: string
  gender: string
  age: string
  accent: string
  useCase: string
  description: string
  previewUrl: string
  usage1y: number
  clonedBy: number
}

export async function fetchSwedishVoices(): Promise<LibraryVoice[]> {
  const key = process.env.ELEVENLABS_API_KEY
  if (!key) throw new Error('ELEVENLABS_API_KEY saknas')
  const out: LibraryVoice[] = []
  for (let page = 0; page < 60; page++) {
    const res = await fetchPage(key, page)
    if (!res.ok) throw new Error(`ElevenLabs svarade ${res.status}`)
    const data = (await res.json()) as { voices: Record<string, unknown>[]; has_more?: boolean }
    for (const v of data.voices) {
      if (typeof v.preview_url !== 'string' || !v.preview_url) continue
      out.push({
        id: String(v.voice_id),
        name: String(v.name ?? ''),
        gender: String(v.gender ?? ''),
        age: String(v.age ?? ''),
        accent: String(v.accent ?? ''),
        useCase: String(v.use_case ?? ''),
        description: String(v.description ?? '').slice(0, 280),
        previewUrl: v.preview_url,
        usage1y: Number(v.usage_character_count_1y) || 0,
        clonedBy: Number(v.cloned_by_count) || 0,
      })
    }
    if (!data.has_more) break
  }
  return out
}

// ElevenLabs svarar 429 om sidorna hämtas för tätt. Försök igen med paus.
// Bara lyckade svar cachas (Next data cache, ett dygn).
async function fetchPage(key: string, page: number): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(
      `https://api.elevenlabs.io/v1/shared-voices?language=sv&page_size=100&page=${page}`,
      { headers: { 'xi-api-key': key }, next: { revalidate: 86400 } },
    )
    if (res.status !== 429 || attempt >= 5) return res
    await new Promise(r => setTimeout(r, 1000 * (attempt + 1)))
  }
}
