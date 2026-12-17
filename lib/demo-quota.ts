// Kostnadsskydd för demot "Testa med din egen hemsida".
//
// - högst DEMO_PER_IP_PER_DAY demosamtal per IP och dygn
// - globalt tak per dygn: miljövariabeln DEMO_DAILY_CAP (standard 40)
// - Cloudflare Turnstile före allt annat
//
// Räknarna ligger i public_rate_limit via rate_limit_hit (050), samma som
// lib/rate-limit.ts, med datumet i nyckeln. Raden "demo-site:global:ÅÅÅÅ-MM-DD"
// är alltså loggen över antal demoförsök per dag. Ingen IP sparas i klartext.
//
// Till skillnad från lib/rate-limit.ts är det här FAIL CLOSED: går databasen
// inte att nå startas inget demo. Det är pengar, inte en kunds inkorg.

export const DEMO_PER_IP_PER_DAY = 3
export const DEMO_MAX_SECONDS = 120

export function dailyCap(): number {
  const n = Number(process.env.DEMO_DAILY_CAP)
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 40
}

export function clientIp(req: Request): string {
  return req.headers.get('x-real-ip')?.trim() || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'okänd'
}

async function sha256(text: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32)
}

function today(): string {
  // Svensk kalenderdag, så att taket nollställs vid midnatt här.
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' }).format(new Date())
}

async function hit(bucket: string, max: number): Promise<boolean | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  try {
    const res = await fetch(`${url}/rest/v1/rpc/rate_limit_hit`, {
      method: 'POST',
      headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ p_bucket: bucket, p_window_seconds: 86400, p_max: max }),
      signal: AbortSignal.timeout(1500),
    })
    if (!res.ok) return null
    return (await res.json()) === true
  } catch {
    return null
  }
}

export type QuotaResult = { ok: true } | { ok: false; status: number; error: string }

/** Räknar ett demoförsök. Kolla Turnstile först, så att robotar inte äter upp kvoten. */
export async function takeDemoQuota(req: Request): Promise<QuotaResult> {
  const day = today()
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  const ipBucket = `demo-site:ip:${day}:${await sha256(`${key}|${clientIp(req)}`)}`
  const perIp = await hit(ipBucket, DEMO_PER_IP_PER_DAY)
  if (perIp === null) return { ok: false, status: 503, error: 'Demot är inte tillgängligt just nu.' }
  if (!perIp) return { ok: false, status: 429, error: 'Du har provat demot tre gånger i dag. Välkommen tillbaka i morgon, eller ring 076-685 13 36.' }
  const global = await hit(`demo-site:global:${day}`, dailyCap())
  if (global === null) return { ok: false, status: 503, error: 'Demot är inte tillgängligt just nu.' }
  if (!global) return { ok: false, status: 429, error: 'Demot är fullbokat för i dag. Ring 076-685 13 36 och hör receptionisten i stället.' }
  console.info(`[demo-site] demo startat ${day}`)
  return { ok: true }
}

// Cloudflares officiella testnycklar, som alltid godkänner. Används bara
// utanför produktion när riktiga nycklar saknas, så att previewn går att prova.
const TEST_SECRET = '1x0000000000000000000000000000000AA'

export async function verifyTurnstile(token: string | undefined, req: Request): Promise<boolean> {
  const isProd = process.env.VERCEL_ENV === 'production'
  const secret = process.env.TURNSTILE_SECRET_KEY || (isProd ? '' : TEST_SECRET)
  if (!secret || !token || token.length > 2048) return false
  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: clientIp(req) })
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(4000),
    })
    const data = (await res.json()) as { success?: boolean }
    return data.success === true
  } catch {
    return false
  }
}
