'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { LEAD_STATUS, LEAD_STATUSES } from '@/lib/lead-status'

// ─── Constants ───────────────────────────────────────────────────────────────
const TODAY = new Date().toISOString().split('T')[0]
const DEFAULT_CALL_GOAL = 20
const DEFAULT_PROPOSAL_GOAL = 5

/** sv-SE currency, no decimals — amounts here are whole kronor. */
function kr(n: number): string {
  return `${n.toLocaleString('sv-SE', { maximumFractionDigits: 0 })} kr`
}

const CHECKLIST_ITEMS = [
  { key: 'cold_calls', label: 'Gör dina dagliga cold calls' },
  { key: 'update_crm', label: 'Uppdatera CRM med nya leads' },
  { key: 'follow_up', label: 'Följ upp kontaktade leads' },
  { key: 'send_proposals', label: 'Skicka förslag till varma leads' },
]

// Was a private list of English keys (contacted/meeting/proposal/won/lost) that
// matched none of the slugs the CRM writes, so every step but "Ny" rendered 0.
const PIPELINE_STATUSES = LEAD_STATUSES.map(({ value, label }) => ({ key: value, label }))

// ─── Types ────────────────────────────────────────────────────────────────────
interface Stats {
  todayCalls: number
  meetingLeads: number
  activeClients: number
  todayProposals: number
  /** Sum of paid invoices, all time. */
  grossRevenue: number
  /** Sum of paid invoices flagged is_recurring — the only honest basis for MRR. */
  mrr: number
  pipeline: Record<string, number>
}

interface Agent { id: string; name: string; status: string }
interface Meeting { id: string; title: string; scheduled_at: string; status: string }
interface Activity { id: string; description: string; created_at: string }

// ─── Small reusable pieces ────────────────────────────────────────────────────
// Platta kort: tunn kant, ingen skugga, inga effekter.
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg p-4" style={{ border: '1px solid rgba(255,255,255,0.12)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
      {children}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <Card>
      <p className="text-[13px] mb-1" style={{ color: 'var(--slate)' }}>{label}</p>
      <p className="text-2xl font-semibold tabular-nums" style={{ color: 'var(--cream)' }}>{value}</p>
    </Card>
  )
}

function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0
  return (
    <div className="w-full rounded-full h-1.5" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
      <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: '#8b5cf6' }} />
    </div>
  )
}

function statusLabel(s: string) {
  const m: Record<string, string> = {
    active: 'Aktiv', draft: 'Utkast', inactive: 'Inaktiv',
    scheduled: 'Planerat', completed: 'Klar', cancelled: 'Avbokad',
  }
  return m[s] ?? s
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just nu'
  if (m < 60) return `${m}m sedan`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h sedan`
  return `${Math.floor(h / 24)}d sedan`
}

function formatMeetingTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('sv-SE', { weekday: 'short', month: 'short', day: 'numeric' }) +
    ' ' + d.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  // ─ Data state
  const [displayName, setDisplayName] = useState<string>('')
  const [stats, setStats] = useState<Stats>({ todayCalls: 0, meetingLeads: 0, activeClients: 0, todayProposals: 0, grossRevenue: 0, mrr: 0, pipeline: {} })
  const [agents, setAgents] = useState<Agent[]>([])
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [activity, setActivity] = useState<Activity[]>([])
  const [proposalGoal, setProposalGoal] = useState<number>(DEFAULT_PROPOSAL_GOAL)
  const [editingGoal, setEditingGoal] = useState(false)
  const [goalInput, setGoalInput] = useState('')
  const goalInputRef = useRef<HTMLInputElement>(null)

  const [callGoal, setCallGoal] = useState<number>(DEFAULT_CALL_GOAL)
  const [editingCallGoal, setEditingCallGoal] = useState(false)
  const [callGoalInput, setCallGoalInput] = useState('')
  const callGoalInputRef = useRef<HTMLInputElement>(null)

  const [goalError, setGoalError] = useState('')
  const [loadError, setLoadError] = useState('')

  // ─ Checklist state (stored in localStorage per date, synced to Supabase)
  const [checklist, setChecklist] = useState<Record<string, boolean>>({})
  const deviceId = useRef<string>('')

  // ─ UI state
  const [loading, setLoading] = useState(true)

  // ─── Fetch all dashboard data ────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    try {
      const todayStart = `${TODAY}T00:00:00.000Z`
      const todayEnd = `${TODAY}T23:59:59.999Z`

      const [
        profileRes,
        callsRes,
        meetingLeadsRes,
        activeClientsRes,
        proposalsRes,
        pipelineRes,
        agentsRes,
        meetingsRes,
        activityRes,
        checklistRes,
        invoicesRes,
      ] = await Promise.all([
        supabase.from('profile').select('*').maybeSingle(),
        supabase.from('call_logs').select('id', { count: 'exact', head: true })
          .gte('created_at', todayStart).lte('created_at', todayEnd),
        supabase.from('leads').select('id', { count: 'exact', head: true }).eq('status', LEAD_STATUS.MOTE),
        // active = review_clients + agents with status active
        supabase.from('review_clients').select('id', { count: 'exact', head: true }),
        supabase.from('proposals').select('id', { count: 'exact', head: true })
          .gte('created_at', todayStart).lte('created_at', todayEnd),
        supabase.from('leads').select('status'),
        supabase.from('agents').select('id, name, status').limit(10),
        supabase.from('meetings').select('id, title, scheduled_at, status')
          .gte('scheduled_at', new Date().toISOString())
          .order('scheduled_at', { ascending: true }).limit(5),
        supabase.from('activity_log').select('id, description, created_at')
          .order('created_at', { ascending: false }).limit(5),
        supabase.from('daily_checklist').select('item_key, completed')
          .eq('user_id', deviceId.current).eq('date', TODAY),
        // select('*') rather than naming is_recurring: the column arrives with
        // migration 022, and naming a column that does not exist yet would make
        // PostgREST reject the whole request and blank the dashboard.
        supabase.from('invoices').select('*'),
      ])

      // Profile — both goals live here, not in localStorage.
      if (profileRes.data) {
        const p = profileRes.data as Record<string, unknown>
        setDisplayName((p.display_name as string) ?? '')
        const pg = p.daily_proposal_goal as number | null
        if (pg) { setProposalGoal(pg); setGoalInput(String(pg)) }
        const cg = p.daily_call_goal as number | null
        if (cg) { setCallGoal(cg); setCallGoalInput(String(cg)) }
      }

      // Revenue. Bruttointäkt is every paid invoice; MRR is the paid ones that
      // repeat. Both are 0 until invoices are actually marked paid — that is a
      // real figure, not a placeholder.
      let grossRevenue = 0
      let mrr = 0
      for (const inv of (invoicesRes.data ?? []) as Record<string, unknown>[]) {
        if (inv.status !== 'paid') continue
        const amount = Number(inv.amount) || 0
        grossRevenue += amount
        if (inv.is_recurring === true) mrr += amount
      }

      // Pipeline counts
      const pipeline: Record<string, number> = {}
      for (const row of pipelineRes.data ?? []) {
        pipeline[row.status] = (pipeline[row.status] ?? 0) + 1
      }

      setStats({
        todayCalls: callsRes.count ?? 0,
        meetingLeads: meetingLeadsRes.count ?? 0,
        activeClients: activeClientsRes.count ?? 0,
        todayProposals: proposalsRes.count ?? 0,
        grossRevenue,
        mrr,
        pipeline,
      })

      setAgents(agentsRes.data ?? [])
      setMeetings(meetingsRes.data ?? [])
      setActivity(activityRes.data ?? [])

      // Checklist from Supabase (merge with localStorage)
      const dbChecked: Record<string, boolean> = {}
      for (const row of checklistRes.data ?? []) dbChecked[row.item_key] = row.completed
      setChecklist(prev => ({ ...prev, ...dbChecked }))
    } catch (err) {
      // Was silent, which made a failed load look like an empty account.
      setLoadError(err instanceof Error ? err.message : 'Kunde inte hämta dashboard-data.')
    } finally {
      setLoading(false)
    }
  }, [])

  // ─── Init ────────────────────────────────────────────────────────────────
  useEffect(() => {
    // Device ID (stable per browser, substitute for real user_id pre-auth)
    let id = localStorage.getItem('loopr_device_id')
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem('loopr_device_id', id)
    }
    deviceId.current = id

    // Checklist from localStorage (fast render before Supabase)
    const lsKey = `loopr_checklist_${TODAY}`
    const lsData = localStorage.getItem(lsKey)
    if (lsData) setChecklist(JSON.parse(lsData))

    fetchData()
  }, [fetchData])

  // ─── Checklist toggle ────────────────────────────────────────────────────
  const toggleChecklist = useCallback(async (key: string) => {
    const next = !checklist[key]
    const updated = { ...checklist, [key]: next }
    setChecklist(updated)
    localStorage.setItem(`loopr_checklist_${TODAY}`, JSON.stringify(updated))
    // Persist to Supabase (upsert)
    await supabase.from('daily_checklist').upsert(
      { user_id: deviceId.current, date: TODAY, item_key: key, completed: next },
      { onConflict: 'user_id,date,item_key' }
    )
  }, [checklist])

  // ─── Proposal goal save ──────────────────────────────────────────────────
  /**
   * Both goals persist on the signed-in user's profile row.
   * user_id is always sent: the owner policies in 021_profile_fields.sql check
   * it on insert, and it is harmless under the older blanket policy.
   */
  const saveGoals = useCallback(async (patch: { daily_proposal_goal?: number; daily_call_goal?: number }) => {
    setGoalError('')
    const { data: userData } = await supabase.auth.getUser()
    const uid = userData.user?.id
    if (!uid) { setGoalError('Ingen session — logga in igen.'); return }

    const { error } = await supabase
      .from('profile')
      .upsert({ user_id: uid, ...patch }, { onConflict: 'user_id' })
    if (error) setGoalError(`Målet kunde inte sparas: ${error.message}`)
  }, [])

  const saveGoal = useCallback(async () => {
    const n = Math.max(1, parseInt(goalInput) || DEFAULT_PROPOSAL_GOAL)
    setProposalGoal(n)
    setGoalInput(String(n))
    setEditingGoal(false)
    await saveGoals({ daily_proposal_goal: n })
  }, [goalInput, saveGoals])

  const saveCallGoal = useCallback(async () => {
    const n = Math.max(1, parseInt(callGoalInput) || DEFAULT_CALL_GOAL)
    setCallGoal(n)
    setCallGoalInput(String(n))
    setEditingCallGoal(false)
    await saveGoals({ daily_call_goal: n })
  }, [callGoalInput, saveGoals])

  // Focus goal input when editing starts
  useEffect(() => {
    if (editingGoal) goalInputRef.current?.focus()
  }, [editingGoal])

  useEffect(() => {
    if (editingCallGoal) callGoalInputRef.current?.focus()
  }, [editingCallGoal])

  // ─── Loading ─────────────────────────────────────────────────────────────
  if (loading) {
    return <p className="text-sm" style={{ color: 'var(--slate)' }}>Hämtar dagens läge…</p>
  }

  // ─── Derived values ───────────────────────────────────────────────────────
  const pipelineMax = Math.max(...Object.values(stats.pipeline), 1)
  const pipelineEmpty = Object.values(stats.pipeline).every(v => v === 0)
  const checklistDone = CHECKLIST_ITEMS.filter(i => checklist[i.key]).length
  const callsLeft = Math.max(0, callGoal - stats.todayCalls)
  const proposalsLeft = Math.max(0, proposalGoal - stats.todayProposals)
  const empties = [
    activity.length === 0 && 'aktiviteter idag',
    meetings.length === 0 && 'planerade möten',
    agents.length === 0 && 'agenter',
  ].filter(Boolean) as string[]

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="space-y-5 pb-8 max-w-5xl">

      <h1 className="text-2xl font-semibold" style={{ color: 'var(--cream)' }}>
        Idag{displayName ? ` · ${displayName}` : ''}
      </h1>

      {(loadError || goalError) && (
        <Card>
          {loadError && <p className="text-sm" style={{ color: '#fca5a5' }}>{loadError}</p>}
          {goalError && <p className="text-sm" style={{ color: '#fcd34d' }}>{goalError}</p>}
        </Card>
      )}

      {/* Mål: samtal och förslag. Siffran efter / går att klicka för att ändra mål. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <GoalCard
          label="Samtal idag" value={stats.todayCalls} goal={callGoal}
          editing={editingCallGoal} input={callGoalInput} inputRef={callGoalInputRef}
          onInput={setCallGoalInput} onSave={saveCallGoal}
          onEdit={() => { setEditingCallGoal(true); setCallGoalInput(String(callGoal)) }}
          note={callsLeft === 0 ? 'Målet är nått.' : `${callsLeft} kvar till målet`}
          ariaLabel="Dagligt samtalsmål"
        />
        <GoalCard
          label="Förslag idag" value={stats.todayProposals} goal={proposalGoal}
          editing={editingGoal} input={goalInput} inputRef={goalInputRef}
          onInput={setGoalInput} onSave={saveGoal}
          onEdit={() => { setEditingGoal(true); setGoalInput(String(proposalGoal)) }}
          note={proposalsLeft === 0 ? 'Målet är nått.' : `${proposalsLeft} kvar till målet`}
          ariaLabel="Dagligt förslagsmål"
        />
      </div>

      {/* Övriga siffror. MRR och intäkt visas först när det finns betalda fakturor. */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Möten" value={stats.meetingLeads} />
        <Stat label="Aktiva kunder" value={stats.activeClients} />
        {stats.mrr > 0 && <Stat label="MRR" value={kr(stats.mrr)} />}
        {stats.grossRevenue > 0 && <Stat label="Intäkt" value={kr(stats.grossRevenue)} />}
      </div>

      {/* Checklistan, kompakt: en rad med fyra bockar. */}
      <Card>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="text-sm font-medium" style={{ color: 'var(--cream)' }}>
            Checklista {checklistDone}/{CHECKLIST_ITEMS.length}
          </p>
          {CHECKLIST_ITEMS.map(item => (
            <label key={item.key} className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: checklist[item.key] ? 'var(--slate)' : 'var(--cream)' }}>
              <input
                type="checkbox"
                checked={!!checklist[item.key]}
                onChange={() => toggleChecklist(item.key)}
                className="w-4 h-4 accent-[#6d28d9]"
              />
              {item.label}
            </label>
          ))}
        </div>
      </Card>

      <Card>
        <p className="text-sm font-medium mb-3" style={{ color: 'var(--cream)' }}>Pipeline</p>
        {pipelineEmpty ? (
          <p className="text-sm" style={{ color: 'var(--slate)' }}>Inga leads i pipeline.</p>
        ) : (
          <div className="space-y-2">
            {PIPELINE_STATUSES.map(({ key, label }) => {
              const count = stats.pipeline[key] ?? 0
              return (
                <div key={key} className="flex items-center gap-3">
                  <span className="text-[13px] w-28 shrink-0" style={{ color: 'var(--slate)' }}>{label}</span>
                  <div className="flex-1"><ProgressBar value={count} max={pipelineMax} /></div>
                  <span className="text-[13px] w-6 text-right shrink-0" style={{ color: 'var(--cream)' }}>{count}</span>
                </div>
              )
            })}
          </div>
        )}
      </Card>

      {(activity.length > 0 || meetings.length > 0 || agents.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {activity.length > 0 && (
            <Card>
              <p className="text-sm font-medium mb-3" style={{ color: 'var(--cream)' }}>Aktivitet</p>
              <ul className="space-y-2">
                {activity.map(a => (
                  <li key={a.id}>
                    <p className="text-sm" style={{ color: 'var(--cream)' }}>{a.description}</p>
                    <p className="text-[13px]" style={{ color: 'var(--slate)' }}>{timeAgo(a.created_at)}</p>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {meetings.length > 0 && (
            <Card>
              <p className="text-sm font-medium mb-3" style={{ color: 'var(--cream)' }}>Kommande möten</p>
              <ul className="space-y-2">
                {meetings.map(m => (
                  <li key={m.id}>
                    <p className="text-sm" style={{ color: 'var(--cream)' }}>{m.title}</p>
                    <p className="text-[13px]" style={{ color: 'var(--slate)' }}>
                      {formatMeetingTime(m.scheduled_at)} · {statusLabel(m.status)}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {agents.length > 0 && (
            <Card>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium" style={{ color: 'var(--cream)' }}>Agenter</p>
                <Link href="/ai-agents" className="text-[13px] underline" style={{ color: 'var(--cream)' }}>Visa alla</Link>
              </div>
              <ul className="space-y-2">
                {agents.map(a => (
                  <li key={a.id} className="flex items-center justify-between gap-3 text-sm">
                    <span style={{ color: 'var(--cream)' }}>{a.name}</span>
                    <span className="text-[13px]" style={{ color: 'var(--slate)' }}>{statusLabel(a.status)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      )}

      {empties.length > 0 && (
        <p className="text-[13px]" style={{ color: 'var(--slate)' }}>
          Inga {empties.join(', ')}.
        </p>
      )}
    </div>
  )
}

function GoalCard(props: {
  label: string; value: number; goal: number; editing: boolean; input: string
  inputRef: React.RefObject<HTMLInputElement | null>; onInput: (v: string) => void
  onSave: () => void; onEdit: () => void; note: string; ariaLabel: string
}) {
  return (
    <Card>
      <p className="text-[13px] mb-1" style={{ color: 'var(--slate)' }}>{props.label}</p>
      <div className="flex items-baseline gap-1.5 mb-3">
        <span className="text-3xl font-semibold tabular-nums" style={{ color: 'var(--cream)' }}>{props.value}</span>
        <span className="text-xl" style={{ color: 'var(--slate)' }}>/</span>
        {props.editing ? (
          <input
            ref={props.inputRef} type="number" min={1} value={props.input}
            onChange={e => props.onInput(e.target.value)} onBlur={props.onSave}
            onKeyDown={e => e.key === 'Enter' && props.onSave()}
            className="w-14 text-xl bg-transparent border-b outline-none text-center"
            style={{ color: 'var(--cream)', borderColor: '#8b5cf6' }}
            aria-label={props.ariaLabel}
          />
        ) : (
          <button onClick={props.onEdit} className="text-xl underline decoration-dotted tabular-nums" style={{ color: 'var(--cream)' }} title="Ändra mål">
            {props.goal}
          </button>
        )}
      </div>
      <ProgressBar value={props.value} max={props.goal} />
      <p className="text-[13px] mt-2" style={{ color: 'var(--slate)' }}>{props.note}</p>
    </Card>
  )
}
