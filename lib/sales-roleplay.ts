import type { Turn } from '@/lib/call-transcript'

// Säljlinjens testdemo: assistenten svarar som uppringarens företag
// ("[Företaget], hej! Vad gäller det?") och avslutar rollen med "Så skulle det
// låta för era kunder." Namn, nummer och ärende som sägs däremellan är
// påhittade av uppringaren och får inte bli leadets uppgifter.
//
// Plockas bort innan transkriptet går till analysen (lib/sales-insights.ts).
// Saknas slutmarkören klipps rollen fram till repliken där demonumret erbjuds
// ("Vill ni ha ett eget demonummer …"), som behålls. Finns ingen sådan replik
// heller (samtalet bröts mitt i rollen) tas allt från starten bort: hellre ett
// tunnare lead än påhittade uppgifter i CRM:et.

const START = /[^.!?]*,\s*hej!?\s*vad gäller det/i
const END = /så skulle det låta för era kunder\.?/i
const OFFER = /vill ni ha ett eget demonummer/i
export const ROLEPLAY_MARK = '[Här fanns ett testsamtal där assistenten spelade företagets receptionist. Det är borttaget.]'

export function withoutRolePlay(turns: Turn[]): Turn[] {
  const out: Turn[] = []
  let inside = false
  let removed = false
  for (const turn of turns) {
    let text = turn.text
    if (!inside && turn.speaker === 'receptionist') {
      const s = text.search(START)
      if (s >= 0) {
        inside = true
        removed = true
        const before = text.slice(0, s).trim()
        if (before) out.push({ ...turn, text: before })
        text = text.slice(s)
      }
    }
    if (inside) {
      if (turn.speaker !== 'receptionist') continue
      const e = text.match(END)
      if (!e || e.index === undefined) {
        // Ingen slutfras: rollen slutar där demonumret erbjuds, och den repliken behålls.
        const o = text.search(OFFER)
        if (o < 0) continue
        inside = false
        out.push({ speaker: 'unknown', text: ROLEPLAY_MARK })
        out.push({ ...turn, text: text.slice(o) })
        continue
      }
      inside = false
      out.push({ speaker: 'unknown', text: ROLEPLAY_MARK })
      const after = text.slice(e.index + e[0].length).trim()
      if (after) out.push({ ...turn, text: after })
      continue
    }
    out.push({ ...turn, text })
  }
  if (inside && removed) out.push({ speaker: 'unknown', text: ROLEPLAY_MARK })
  return out
}
