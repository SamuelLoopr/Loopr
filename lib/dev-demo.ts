// Lokal demodata för kundvyn (/master/lokal-demo). BARA för utveckling.
//
// Varför: kundvyn ska kunna visas och testas utan en enda riktig uppringare och
// utan att något skrivs i produktionsdatabasen. Routerna under
// /api/public-agent/[shareId] svarar då med påhittade samtal ur
// lib/dev-demo-data.ts i stället för att fråga Supabase.
//
// SKYDD MOT PRODUKTION — tre lager:
//  1. process.env.NODE_ENV byts ut mot en konstant när Next bygger. `next build`
//     (det Vercel kör) sätter alltid "production", oavsett miljövariabler, så
//     villkoret nedan blir `false` redan i den byggda koden och grenen tas bort.
//  2. Ingen query-parameter, cookie, header eller miljövariabel läses. Det
//     finns alltså inget att sätta i Vercel eller i en adress för att slå på det.
//  3. Datan importeras dynamiskt inifrån den bortplockade grenen
//     (loadDevDemo), så den hamnar inte ens i produktionsbygget. Kontrollerat
//     med `next build` + grep efter demonamnen i .next/.
export const DEV_DEMO_SHARE_ID = 'lokal-demo'

export function isDevDemo(shareId: string): boolean {
  return process.env.NODE_ENV === 'development' && shareId === DEV_DEMO_SHARE_ID
}

export async function loadDevDemo() {
  // Ett villkorsuttryck med konstant villkor: webpack stryker då import():en
  // helt i produktion, så demodatan inte ens blir en egen fil i bygget.
  return process.env.NODE_ENV === 'development' ? import('./dev-demo-data') : null
}
