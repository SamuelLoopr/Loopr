import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { maskNumber } from '@/lib/mask-number'

// Admin: alla telefonnummer och vart de går. ENBART LÄSNING.
//
// Behörighet i tre lager: middleware.ts kräver en session för /api/admin/*,
// den här routen kräver dessutom att användaren är operatör (is_operator()),
// och databasfrågorna körs med användarens egen klient så att RLS (048) gäller
// även här — inte med service-rollen.
//
// Här finns bara GET. Inga anrop som ändrar 46elks, ElevenLabs eller agents:
// mot ElevenLabs görs bara GET-förfrågningar. Numren maskas till de fyra sista
// siffrorna innan de lämnar servern; hela numret skickas aldrig.

export const dynamic = 'force-dynamic'

const DAY_MS = 86_400_000
const EL = 'https://api.elevenlabs.io'

export interface AdminNumberRow {
  number: string
  agentName: string | null
  agentStatus: string | null
  elevenLabsAgent: string | null
  voice: string | null
  model: string | null
  lastCallAt: string | null
  errors7d: number
  calls7d: number
  ok: boolean
  problems: string[]
}

async function elGet<T>(path: string, key: string): Promise<T | null> {
  try {
    const res = await fetch(`${EL}${path}`, { method: 'GET', headers: { 'xi-api-key': key }, cache: 'no-store' })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

interface ElPhone { phone_number: string; assigned_agent?: { agent_id: string; agent_name?: string } | null }
interface ElAgent { name?: string; conversation_config?: { tts?: { voice_id?: string; model_id?: string } } }

export async function GET() {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Inte inloggad.' }, { status: 401 })
  const { data: isOperator } = await supabase.rpc('is_operator')
  if (isOperator !== true) return NextResponse.json({ error: 'Bara för admin.' }, { status: 403 })

  const since = new Date(Date.now() - 7 * DAY_MS).toISOString()
  const [phonesRes, agentsRes, callsRes] = await Promise.all([
    supabase.from('phone_numbers').select('phone_number, agent_id'),
    supabase.from('agents').select('id, name, status, voice_id'),
    supabase.from('call_logs').select('agent_id, to_number, status, created_at').gte('created_at', since).limit(5000),
  ])
  if (phonesRes.error || agentsRes.error || callsRes.error) {
    return NextResponse.json({ error: 'Kunde inte läsa databasen.' }, { status: 500 })
  }

  // Senaste samtalet per agent, över all tid (en fråga per agent med nummer).
  const agentIds = [...new Set((phonesRes.data ?? []).map(p => p.agent_id).filter(Boolean))] as string[]
  const lastByAgent = new Map<string, string>()
  await Promise.all(agentIds.map(async id => {
    const { data } = await supabase.from('call_logs').select('created_at').eq('agent_id', id)
      .order('created_at', { ascending: false }).limit(1).maybeSingle()
    if (data?.created_at) lastByAgent.set(id, data.created_at as string)
  }))

  // ElevenLabs: vilket EL-nummer går till vilken EL-agent, och dess röst/modell.
  const key = process.env.ELEVENLABS_API_KEY
  const elPhones = key ? (await elGet<ElPhone[]>('/v1/convai/phone-numbers', key)) ?? [] : []
  const elByNumber = new Map(elPhones.map(p => [p.phone_number.replace(/\D/g, ''), p.assigned_agent ?? null]))
  const elAgentIds = [...new Set(elPhones.map(p => p.assigned_agent?.agent_id).filter(Boolean))] as string[]
  const elAgents = new Map<string, ElAgent | null>()
  await Promise.all(elAgentIds.map(async id => { elAgents.set(id, key ? await elGet<ElAgent>(`/v1/convai/agents/${id}`, key) : null) }))
  const voiceIds = new Set<string>()
  for (const a of agentsRes.data ?? []) if (a.voice_id) voiceIds.add(a.voice_id as string)
  for (const a of elAgents.values()) if (a?.conversation_config?.tts?.voice_id) voiceIds.add(a.conversation_config.tts.voice_id)
  const voiceNames = new Map<string, string>()
  await Promise.all([...voiceIds].map(async id => {
    const v = key ? await elGet<{ name?: string }>(`/v1/voices/${id}`, key) : null
    if (v?.name) voiceNames.set(id, v.name)
  }))

  const agents = new Map((agentsRes.data ?? []).map(a => [a.id as string, a]))
  const calls = callsRes.data ?? []

  const rows: AdminNumberRow[] = (phonesRes.data ?? []).map(p => {
    const digits = String(p.phone_number).replace(/\D/g, '')
    const agent = p.agent_id ? agents.get(p.agent_id as string) : undefined
    const el = elByNumber.get(digits) ?? null
    const elAgent = el ? elAgents.get(el.agent_id) ?? null : null
    const tts = elAgent?.conversation_config?.tts
    const voiceId = (agent?.voice_id as string | null) || tts?.voice_id || null
    const mine = calls.filter(c => (c.to_number && String(c.to_number).replace(/\D/g, '') === digits) || (!c.to_number && c.agent_id === p.agent_id))
    const errors7d = mine.filter(c => c.status === 'failed' || c.status === 'error').length

    const problems: string[] = []
    if (!agent) problems.push('Ingen agent i databasen')
    else if (agent.status !== 'deployed') problems.push(`Agenten är ${agent.status ?? 'utan status'}`)
    if (key && !el) problems.push('Numret saknas hos ElevenLabs')
    if (errors7d > 0) problems.push(`${errors7d} fel senaste 7 dagarna`)

    return {
      number: maskNumber(String(p.phone_number)),
      agentName: (agent?.name as string) ?? null,
      agentStatus: (agent?.status as string) ?? null,
      elevenLabsAgent: el ? (el.agent_name ?? elAgent?.name ?? 'namnlös') : null,
      voice: voiceId ? (voiceNames.get(voiceId) ?? 'okänd röst') : null,
      model: tts?.model_id ?? null,
      lastCallAt: p.agent_id ? lastByAgent.get(p.agent_id as string) ?? null : null,
      errors7d,
      calls7d: mine.length,
      ok: problems.length === 0,
      problems,
    }
  })

  return NextResponse.json({ rows, elevenLabsRead: Boolean(key) && elPhones.length > 0 }, { headers: { 'Cache-Control': 'no-store' } })
}
