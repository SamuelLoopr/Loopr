// Manus. Allt är påhittat: företaget, namnet, numret och ärendet.
export const COMPANY = 'Rörfirman'
export const CALLER = { name: 'Anna Berg', phone: '070-123 45 67' }
export const ISSUE = 'Läcka under diskbänken, vill ha besök i dag.'

// Repliker i samtalet (sekunder i videon). Orden visas i takt med
// public/captions.json. Spelar du in ett nytt samtal: kör `npm run captions`
// och justera from/to så att varje replik täcker sina ord.
export const LINES = [
  { who: 'receptionist' as const, from: 3.0, to: 5.3, text: `${COMPANY}, hej! Vad gäller det?` },
  { who: 'caller' as const, from: 5.35, to: 9.4, text: 'Hej, det läcker under diskbänken. Kan någon komma i dag?' },
]
