import type { SupabaseClient } from '@supabase/supabase-js'
import { syncAgentCalls } from '@/lib/call-sync'
import { sendOpsAlert } from '@/lib/ops-alert'

// Samtal som fastnat som in_progress, för att post-call-webhooken aldrig kom
// (t.ex. 30 nov 15:11: SIP-benet 46elks → ElevenLabs föll innan samtalet
// startade). Körs av cron/long-calls var tionde minut.
//
// Samma synk som BOS kör när kundens sida öppnas (lib/call-sync.ts): ett
// samtal som är klart hos ElevenLabs efterbehandlas (sammanfattning + notis,
// notified_at hindrar dubbla mejl), och ett som aldrig kopplades upp sätts
// till error efter NEVER_CONNECTED_AFTER_MS. Skillnaden är att det här inte
// väntar på att någon öppnar BOS.
//
// Inga mejl till kunden om missade samtal. Bara ett ops-larm till Samuel.

/** Så här gammal måste en in_progress-rad vara innan den räknas som fastnad. */
export const STUCK_AFTER_MS = 20 * 60 * 1000
/** Längre bakåt än så letar vi inte. */
const LOOKBACK_MS = 7 * 24 * 60 * 60 * 1000
/** Fortfarande in_progress så här länge efter synken: larma. */
const ALERT_STILL_STUCK_MS = 60 * 60 * 1000

interface StuckRow { id: string; agent_id: string; created_at: string; to_number: string | null }

interface AgentRow {
  id: string
  name: string
  business_name: string | null
  public_share_id: string | null
  client_mode?: boolean | null
  notification_email?: string | null
}

function last4(n: string | null): string {
  return n ? `…${n.replace(/\D/g, '').slice(-4)}` : '…okänd'
}

function stockholmTime(iso: string): string {
  return new Date(iso).toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm', dateStyle: 'short', timeStyle: 'short' })
}

/**
 * Hittar och efterbehandlar fastnade samtal. Returnerar antal fastnade före
 * och hur många som fortfarande är det (null = kunde inte läsa). Kastar aldrig.
 */
export async function recoverStuckCalls(
  supabase: SupabaseClient,
  now: Date = new Date(),
): Promise<{ found: number | null; stillStuck: number | null; closedAsError: number; alert: string | null }> {
  const none = { found: null, stillStuck: null, closedAsError: 0, alert: null }
  try {
    const { data, error } = await supabase
      .from('call_logs')
      .select('id, agent_id, created_at, to_number')
      .eq('status', 'in_progress')
      .eq('provider', '46elks')
      .lt('created_at', new Date(now.getTime() - STUCK_AFTER_MS).toISOString())
      .gt('created_at', new Date(now.getTime() - LOOKBACK_MS).toISOString())
    if (error) {
      console.error('[stuck-calls] Kunde inte läsa call_logs:', error.message)
      return none
    }
    const stuck = (data ?? []) as StuckRow[]
    if (stuck.length === 0) return { found: 0, stillStuck: 0, closedAsError: 0, alert: null }

    const agentIds = [...new Set(stuck.map(r => r.agent_id))]
    const { data: agents, error: agentError } = await supabase
      .from('agents')
      .select('id, name, business_name, public_share_id, client_mode, notification_email')
      .in('id', agentIds)
    if (agentError) {
      console.error('[stuck-calls] Kunde inte läsa agenter:', agentError.message)
      return { ...none, found: stuck.length }
    }

    await Promise.allSettled(((agents ?? []) as AgentRow[]).map(a =>
      syncAgentCalls(supabase, {
        id: a.id,
        shareId: a.public_share_id ?? '',
        businessName: a.business_name || a.name,
        // Samma regel som BOS: notiser bara för betalande kunders sidor.
        notificationEmail: a.client_mode === true ? (a.notification_email ?? null) : null,
      }),
    ))

    // Läs om raderna och se vad synken gjorde med dem.
    const { data: after, error: afterError } = await supabase
      .from('call_logs')
      .select('id, status, error_message')
      .in('id', stuck.map(r => r.id))
    if (afterError) {
      console.error('[stuck-calls] Kunde inte läsa om raderna:', afterError.message)
      return { ...none, found: stuck.length }
    }
    const byId = new Map((after ?? []).map(r => [r.id as string, r as { status: string; error_message: string | null }]))

    const lines: string[] = []
    let closedAsError = 0
    let stillStuck = 0
    for (const row of stuck) {
      const now_ = byId.get(row.id)
      const when = `${stockholmTime(row.created_at)} till ${last4(row.to_number)}`
      if (now_?.status === 'error') {
        closedAsError++
        lines.push(`${when}: kopplades aldrig upp, satt till error. Ring tillbaka? Numret finns i BOS.`)
      } else if (now_?.status === 'in_progress') {
        stillStuck++
        if (now.getTime() - new Date(row.created_at).getTime() > ALERT_STILL_STUCK_MS) {
          lines.push(`${when}: fortfarande in_progress efter synk mot ElevenLabs.`)
        }
      }
    }

    const alert = lines.length
      ? await sendOpsAlert(supabase, 'call_failed', `Fastnade samtal:\n${lines.join('\n')}`)
      : null
    if (lines.length) console.warn(`[stuck-calls] ${closedAsError} satt till error, ${stillStuck} fortfarande in_progress`)
    return { found: stuck.length, stillStuck, closedAsError, alert }
  } catch (err) {
    console.error('[stuck-calls] Kastade:', err)
    return none
  }
}
