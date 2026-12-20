// Påhittade samtal för den lokala kundvyn. Importeras bara via loadDevDemo()
// i lib/dev-demo.ts, som är död kod i produktion. Alla namn och nummer är
// påhittade (070-123 45 67 m.fl. är fiktiva testnummer).
import type { ClientStatus } from '@/lib/client-status'
import type { PublicCall, PublicCallsResponse } from '@/lib/public-calls'

const MIN = 60_000
const HOUR = 60 * MIN

function ago(ms: number): string {
  return new Date(Date.now() - ms).toISOString()
}

function ref(n: number): string {
  return n.toString(16).padStart(32, 'd')
}

type Seed = Omit<PublicCall, 'ref' | 'status' | 'note' | 'bookings' | 'transcript'> & {
  status?: ClientStatus
  note?: string | null
  lines: [('caller' | 'receptionist'), string][]
}

const SEEDS: Seed[] = [
  {
    startedAt: ago(25 * MIN), durationSec: 74, callerName: 'Anna Berg',
    caller: '070-123 45 67', callbackNumber: '+46701234567',
    summary: 'Vill avboka sin tid i morgon kl 10:00. Önskar ny tid nästa vecka, helst förmiddag.',
    contactRequest: 'callback', contactNote: 'Ny tid nästa vecka, förmiddag', urgent: true,
    lines: [
      ['receptionist', 'Tandkliniken, det här är Lisa. Vad gäller det?'],
      ['caller', 'Hej, Anna Berg här. Jag behöver avboka min tid i morgon klockan tio.'],
      ['receptionist', 'Det ordnar jag. Vill du ha en ny tid?'],
      ['caller', 'Ja gärna, nästa vecka på förmiddagen.'],
      ['receptionist', 'Jag har noterat det. Någon ringer upp dig på 070-123 45 67.'],
    ],
  },
  {
    startedAt: ago(1 * HOUR + 10 * MIN), durationSec: 96, callerName: 'Erik Lund',
    caller: '070-234 56 78', callbackNumber: '+46702345678', business: true,
    summary: 'Lagerchef på Byggvaror AB. Behöver två lagerarbetare i morgon kl 07–16.',
    contactRequest: 'callback', contactNote: 'Två lagerarbetare i morgon', urgent: true,
    lines: [
      ['receptionist', 'Hej, det här är Lisa. Vad gäller det?'],
      ['caller', 'Erik Lund på Byggvaror AB. Vi behöver två lagerarbetare i morgon.'],
      ['receptionist', 'Vilka tider gäller det?'],
      ['caller', 'Sju till fyra.'],
    ],
  },
  {
    startedAt: ago(2 * HOUR + 40 * MIN), durationSec: 58, callerName: 'Sara Ek',
    caller: '070-345 67 89', callbackNumber: '+46703456789',
    summary: 'Ny patient. Vill boka en undersökning, flexibel med tid.',
    contactRequest: 'meeting', contactNote: null,
    lines: [
      ['caller', 'Hej, jag vill bli patient hos er och boka en undersökning.'],
      ['receptionist', 'Vad roligt. Jag tar ditt namn och nummer så ringer vi upp.'],
    ],
  },
  {
    startedAt: ago(4 * HOUR), durationSec: 41, callerName: 'Jonas Holm',
    caller: '070-456 78 90', callbackNumber: '+46704567890',
    summary: 'Frågar om ni har öppet på lördagar.',
    contactRequest: null, contactNote: null, status: 'kontaktad',
    lines: [['caller', 'Har ni öppet på lördagar?']],
  },
  {
    startedAt: ago(26 * HOUR), durationSec: 83, callerName: 'Maria Sund',
    caller: '070-567 89 01', callbackNumber: '+46705678901',
    summary: 'Undersköterska, söker jobb i Umeå. Vill bli kontaktad om lediga pass.',
    contactRequest: 'callback', contactNote: 'Söker pass i Umeå',
    lines: [['caller', 'Hej, jag söker jobb som undersköterska i Umeå.']],
  },
  {
    startedAt: ago(3 * 24 * HOUR), durationSec: 66, callerName: 'Per Nyström',
    caller: '070-678 90 12', callbackNumber: '+46706789012',
    summary: 'Vill flytta sin tid på torsdag till veckan efter.',
    contactRequest: 'callback', contactNote: null, status: 'avslutad', note: 'Flyttad till 14/1 kl 09.',
    lines: [['caller', 'Kan jag flytta min tid på torsdag?']],
  },
  {
    startedAt: ago(9 * 24 * HOUR), durationSec: 37, callerName: null,
    caller: 'Dolt nummer',
    summary: 'Ville veta adressen till mottagningen.',
    contactRequest: null, contactNote: null, status: 'avslutad',
    lines: [['caller', 'Vilken adress har ni?']],
  },
]

// Lever så länge dev-servern lever: statusar och anteckningar som sätts lokalt.
const store = new Map<string, { status: ClientStatus; note: string | null }>()

export function demoCalls(): PublicCallsResponse {
  const calls: PublicCall[] = SEEDS.map((seed, i) => {
    const r = ref(i + 1)
    const { lines, status, note, ...rest } = seed
    const saved = store.get(r)
    return {
      ...rest,
      ref: r,
      status: saved?.status ?? status ?? 'ny',
      note: saved ? saved.note : note ?? null,
      bookings: [],
      transcript: lines.map(([speaker, text]) => ({ speaker, text })),
    }
  })
  return { calls, processing: 0, editable: true, bookingsEnabled: false }
}

export function demoUpdate(r: string, patch: { status?: ClientStatus; note?: string | null }) {
  const call = demoCalls().calls.find(c => c.ref === r)
  if (!call) return null
  const next = {
    status: patch.status ?? call.status,
    note: 'note' in patch ? (patch.note?.trim() || null) : call.note,
  }
  store.set(r, next)
  return { ...next, updatedAt: new Date().toISOString() }
}

export const demoMaster = {
  mode: 'client' as const,
  business: { agentName: 'Lokal demo', businessName: 'Tandkliniken (lokal demo)' },
  calls: true,
  account: {
    receptionistActive: true,
    phoneNumbers: ['+46700000000'],
    callsLast30Days: 7,
    followUp: null,
    notificationEmail: null,
  },
}
