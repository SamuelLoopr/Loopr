// Shared facts for the public site (start page, integritetspolicy, sakerhet).
// Keep every claim here in sync with what is actually true; the figures in
// CASE were counted from call_logs and 46elks and approved before publishing.

export const SALES_PHONE_DISPLAY = '076-685 13 36'
export const SALES_PHONE_TEL = '+46766851336'

// Samma Cal.com-händelse (15 min) som säljlinjen bokar via API:t.
export const BOOKING_URL = 'https://cal.com/samuel-hallson-wtqbxs/15min'
export const BOOKING_HREF = BOOKING_URL

export const CONTACT = {
  company: 'Loopr',
  person: 'Samuel Hallson',
  orgNr: '080403-0278',
  place: 'Torslanda',
  email: 'samuel@tryloopr.se',
  phoneDisplay: '070-256 06 22',
  phoneTel: '+46702560622',
}

// Kundcaset (namnges inte), linje …3290. Räknat ur call_logs 18 dec 2026,
// november i svensk tid:
//   november: 141 samtal, 129 med status completed (12 error)
//   över 30 s i november: 89, varav 86 med contact_request callback/meeting/quote
//   17 nov–17 dec: 137 samtal, 132 completed
export const CASE = {
  // Ort för rubriken. Tom sträng: rubriken nämner ingen ort.
  place: '',
  answeredInNovember: 129,
  answeredInNovemberTotal: 141,
  caseOver30sCount: 86,
  caseOver30sTotal: 89,
  caseShareOver30s: 97,
  answeredSince: '17 november',
  answeredUntil: '17 december',
  answeredSinceCount: 132,
  answeredSinceTotal: 137,
  answeredSinceShare: 96,
}

// Prislista enligt "Loopr prismodell". Alla priser exklusive moms.
export const PLANS = [
  { name: 'Start', price: 795, minutes: 80, extra: 'Högst 80 min/mån', popular: false },
  { name: 'Standard', price: 1395, minutes: 200, extra: 'Därefter 10 kr/min', popular: true },
  { name: 'Plus', price: 2995, minutes: 500, extra: 'Därefter 10 kr/min', popular: false },
]
export const PRICE_TERMS = {
  setupFee: 2495,
  bindingMonths: 12,
  changesIncluded: 3,
  extraChangeFee: 200,
}
export const PRICE_INCLUDED = [
  'Svarar när ni inte hinner, eller dygnet runt',
  'Egen hälsning och svensk röst',
  'Mejl efter varje samtal',
  'Översikt med ärenden',
  'Brådskande samtal markeras',
  'Data inom EU',
  'Personuppgiftsbiträdesavtal',
]

// 30 sekunders ljudklipp i hero (fil under /public, t.ex. '/ljud/lisa-demo.mp3').
// null: ljudspelaren visas inte.
export const HERO_AUDIO_SRC: string | null = null

// Hero-filmens ljudknapp. Slå på först när en riktig inspelning ligger i
// video/public/samtal.mp3 och filmen är omrenderad.
export const HERO_VIDEO_SOUND = false

// Kundcitat. Lägg bara in citat som kunden godkänt skriftligt. Tom lista:
// citatdelen visas inte.
export const QUOTES: { text: string; who: string }[] = []

export const SITE_URL = 'https://www.tryloopr.se'
