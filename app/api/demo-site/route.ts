import { NextResponse } from 'next/server'
import { buildSystemPrompt } from '@/lib/shared-prompt'
import { SafeFetchError, checkUrl, safeFetchPage } from '@/lib/safe-fetch'
import { buildDemoPrompt, extractFacts, pickSubpages } from '@/lib/site-extract'
import { DEMO_MAX_SECONDS, takeDemoQuota, verifyTurnstile } from '@/lib/demo-quota'
import { DEMO_VOICE_ID } from '@/lib/voices'

// "Testa med din egen hemsida": besökaren anger sin webbadress, vi läser
// startsidan och högst tre undersidor och bygger en tillfällig receptionist.
//
// Ordning: Turnstile → kvot (per IP och globalt) → hämtning → signerad URL.
// Ingenting om besökarens webbplats sparas: prompten byggs i minnet och
// skickas bara i svaret. Det enda som skrivs är räknarna i lib/demo-quota.ts.
//
// Samtalet körs mot samma ElevenLabs-agent som röstdemot på /om-loopr, med
// prompt, hälsning och röst som överstyrning per samtal. Agenten ändras inte.

/** ElevenLabs-agenten för webbdemon på startsidan. Inte hemlig. */
const DEMO_AGENT_ID = 'agent_6001ma2srspgf1yteg8txdkrm1kj'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(req: Request) {
  let body: { url?: unknown; turnstileToken?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Ogiltig förfrågan.' }, { status: 400 })
  }
  const rawUrl = typeof body.url === 'string' ? body.url.trim().slice(0, 300) : ''
  if (!rawUrl) return NextResponse.json({ error: 'Skriv in en webbadress.' }, { status: 400 })

  let target: string
  try {
    target = checkUrl(/^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`).toString()
  } catch (e) {
    return NextResponse.json({ error: e instanceof SafeFetchError ? e.message : 'Ogiltig adress.' }, { status: 400 })
  }

  if (!(await verifyTurnstile(typeof body.turnstileToken === 'string' ? body.turnstileToken : undefined, req))) {
    return NextResponse.json({ error: 'Robotkontrollen gick inte igenom. Ladda om sidan och försök igen.' }, { status: 403 })
  }

  const apiKey = process.env.ELEVENLABS_API_KEY
  // Egen demo-agent (Sanna, eleven_v4_turbo, max 120 s, inga verktyg, ingen
  // webhook, kräver signerad url). Delas inte med någon telefonlinje.
  const agentId = process.env.ELEVENLABS_DEMO_AGENT_ID?.trim() || DEMO_AGENT_ID
  if (!apiKey || !agentId) {
    return NextResponse.json({ error: 'Demot är inte tillgängligt just nu.' }, { status: 503 })
  }

  const quota = await takeDemoQuota(req)
  if (!quota.ok) return NextResponse.json({ error: quota.error }, { status: quota.status })

  let pages: { url: string; html: string }[]
  try {
    const home = await safeFetchPage(target)
    pages = [home]
    const subs = pickSubpages(home.html, home.url, 3)
    const results = await Promise.allSettled(subs.map(u => safeFetchPage(u)))
    for (const r of results) if (r.status === 'fulfilled') pages.push(r.value)
  } catch (e) {
    const msg = e instanceof SafeFetchError ? e.message : 'Kunde inte läsa webbplatsen.'
    return NextResponse.json({ error: `${msg}. Kontrollera adressen och försök igen.` }, { status: 422 })
  }

  const facts = extractFacts(pages)
  const { prompt, welcome } = buildDemoPrompt(facts)

  const res = await fetch(
    `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${encodeURIComponent(agentId)}`,
    { headers: { 'xi-api-key': apiKey }, signal: AbortSignal.timeout(8000) },
  ).catch(() => null)
  if (!res || !res.ok) {
    if (res) console.error(`[demo-site] get_signed_url misslyckades: ${res.status}`)
    return NextResponse.json({ error: 'Kunde inte starta samtalet just nu. Försök igen om en stund.' }, { status: 502 })
  }
  const { signed_url } = (await res.json()) as { signed_url: string }

  return NextResponse.json(
    {
      signedUrl: signed_url,
      prompt: buildSystemPrompt(prompt, 'sv', { businessName: facts.companyName || 'företaget' }),
      welcomeMessage: welcome,
      language: 'sv',
      voiceId: DEMO_VOICE_ID,
      maxSeconds: DEMO_MAX_SECONDS,
      company: facts.companyName,
      found: {
        services: facts.services.length,
        openingHours: facts.openingHours.length > 0,
        contact: facts.phones.length + facts.emails.length > 0,
        pages: pages.length,
      },
    },
    { headers: { 'cache-control': 'no-store' } },
  )
}
