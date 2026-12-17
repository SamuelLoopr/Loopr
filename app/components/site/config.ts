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

// Kundcaset (namnges inte), linje …3290. Räknat 30 nov; sista kontroll av
// novembersiffran görs efter midnatt innan publicering.
export const CASE = {
  answeredInNovember: 126,
  caseShareOver30s: 98, // 84 av 86 samtal över 30 s blev callback/meeting/quote
  // Besvarade samtal sedan 17 nov, enligt Samuel 17 dec: 132 av 137.
  answeredSince: '17 november',
  answeredSinceCount: 132,
  answeredSinceTotal: 137,
  answeredSinceShare: 96,
}

export const SITE_URL = 'https://www.tryloopr.se'
