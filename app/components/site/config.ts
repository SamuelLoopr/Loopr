// Shared facts for the public site (start page, integritetspolicy, sakerhet).
// Keep every claim here in sync with what is actually true; the figures in
// CASE were counted from call_logs and 46elks and approved before publishing.

export const SALES_PHONE_DISPLAY = '076-685 13 36'
export const SALES_PHONE_TEL = '+46766851336'

// TODO(Samuel): klistra in Cal.com-länken som säljlinjen använder.
// Tills dess går "Boka 15 minuter" till ett förifyllt mejl, så knappen
// aldrig leder till en trasig sida.
export const BOOKING_URL = ''
export const BOOKING_HREF =
  BOOKING_URL ||
  'mailto:samuel@tryloopr.se?subject=Boka%2015%20minuter%20om%20Loopr'

export const CONTACT = {
  company: 'Loopr',
  person: 'Samuel Hallson',
  orgNr: '080403-0278',
  place: 'Torslanda',
  email: 'samuel@tryloopr.se',
  phoneDisplay: '070-256 06 22',
  phoneTel: '+46702560622',
}

// Veteranpoolen-kontoret, linje …3290. Räknat 30 nov; sista kontroll av
// novembersiffran görs efter midnatt innan publicering.
export const CASE = {
  answeredInNovember: 126,
  caseShareOver30s: 98, // 84 av 86 samtal över 30 s blev callback/meeting/quote
  everyCallSince: '17 november',
}

export const SITE_URL = 'https://www.tryloopr.se'
