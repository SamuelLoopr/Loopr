import { CONTACT_REQUEST_LABEL, dialableNumber, type PublicContactRequest } from '@/lib/public-calls'
import { subjectPrefix } from '@/lib/priority-flags'

// Notisen som går till klienten när ett samtal är färdiganalyserat.
//
// Bygger ämne, HTML och textversion. Innehållet är klientens eget: hela
// telefonnumret, namnet om det sagts, sammanfattningen, vad den som ringde
// ville, och en länk rakt till samtalet i BOS.
//
// Numret maskeras INTE här. Notisen går bara till klientens egen inställda
// adress, och hela poängen är att de ska kunna ringa upp direkt. Det är samma
// gräns som på sidan i klientläge (lib/public-calls.ts).
//
// Fri från imports av servergrejer så den kan enhetstestas med vanliga `node`.

export interface CallNotification {
  callerName: string | null
  /** Hela numret, E.164. Null när Twilio inte fick något (dolt nummer). */
  fromNumber: string | null
  /**
   * Numret den som ringde själv gav för att bli uppringd (call_logs.callback_number,
   * 042). Null när inget gavs. Står som "Ring upp på" i mejlet.
   */
  givenNumber: string | null
  /** "tisdag 21 oktober, 10–16" — återuppringningen receptionisten lovade, eller null. */
  promisedCallback: string | null
  summary: string
  contactRequest: PublicContactRequest | null
  contactNote: string | null
  startedAt: string
  /** Absolut länk till samtalet i BOS. */
  url: string
  businessName: string
  /** Flaggorna från analysen (051). Sätter "Brådskande: " / "Företag: " först i ämnet. */
  urgent?: boolean
  business?: boolean
}

export interface BuiltEmail {
  subject: string
  html: string
  text: string
}

const WHEN = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Stockholm',
  weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit',
})

/** "måndag 28 september 19:50" i svensk tid, oavsett var servern står. */
function formatWhen(iso: string): string {
  const p = Object.fromEntries(WHEN.formatToParts(new Date(iso)).map(x => [x.type, x.value]))
  return `${p.weekday} ${p.day} ${p.month} ${p.hour}:${p.minute}`
}

/**
 * De fem tecken som kan bryta ut ur HTML-kontext. Sammanfattningen och namnet
 * kommer från en språkmodell som läst vad en främling sagt i telefon, så inget
 * av det får nå mejlet oescapat.
 */
function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Vad den som ringde vill, som en rad: "Vill bli kontaktad — Offert". */
export function badgeText(request: PublicContactRequest | null): string | null {
  return request ? `Vill bli kontaktad — ${CONTACT_REQUEST_LABEL[request]}` : null
}

export function buildCallNotification(call: CallNotification): BuiltEmail {
  // Ett dolt nummer kommer som "anonymous" eller en av Twilios platshållare;
  // det är inget att ringa, så det visas som "Dolt nummer".
  const from = dialableNumber(call.fromNumber)
  const given = dialableNumber(call.givenNumber)
  const ringUpp = given && given !== from ? given : null
  const who = call.callerName ?? from ?? ringUpp ?? 'Okänd uppringare'
  const badge = badgeText(call.contactRequest)
  const number = from ?? 'Dolt nummer'
  // tel: vill ha numret utan mellanslag; E.164 är redan rent.
  const telHref = from

  // Ämnesraden syns i notiser och på låsta skärmar: namnet eller "Okänd
  // uppringare", aldrig telefonnumret. Numret står i mejlet.
  const subjectWho = call.callerName ?? 'Okänd uppringare'
  const subject = subjectPrefix(call) + (badge
    ? `${badge}: ${subjectWho}`
    : `Nytt samtal: ${subjectWho}`)

  const flagLabels = [...(call.urgent ? ['Brådskande'] : []), ...(call.business ? ['Företag'] : [])]
  const heading = call.callerName ?? 'Okänd uppringare'

  const textLines = [
    ...(flagLabels.length ? [flagLabels.join(' · '), ''] : []),
    heading,
    `Nytt samtal till ${call.businessName}, ${formatWhen(call.startedAt)}`,
    '',
    ...(badge ? [badge, ''] : []),
    ...(call.promisedCallback ? [`Utlovad återuppringning: ${call.promisedCallback}`] : []),
    ...(ringUpp ? [`Ring upp på: ${ringUpp}`] : []),
    `${ringUpp ? 'Ringde från' : 'Telefon'}: ${number}`,
    '',
    ...(call.contactNote ? [call.contactNote, ''] : []),
    call.summary,
    '',
    `Öppna samtalet i BOS: ${call.url}`,
  ]

  // Märkena först i mejlet, starka färger så de syns i förhandsvisningen.
  const FLAG_STYLE: Record<string, string> = {
    Brådskande: 'background:#B91C1C;color:#ffffff;',
    Företag: 'background:#B45309;color:#ffffff;',
  }
  const flagsHtml = flagLabels.map(l =>
    `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;border-radius:6px;${FLAG_STYLE[l]}font-size:14px;font-weight:700;">${esc(l)}</span>`,
  ).join('')

  const html = `<!doctype html>
<html lang="sv">
<body style="margin:0;padding:24px 12px;background:#f4f2f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#151313;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e6e1ee;">
    <tr>
      <td style="padding:22px 24px 18px;border-bottom:1px solid #eeeaf4;${call.urgent ? 'border-top:5px solid #B91C1C;' : ''}">
        ${flagsHtml ? `<div style="margin:0 0 10px;">${flagsHtml}</div>` : ''}
        <p style="margin:0;font-size:14px;color:#6b6676;">Nytt samtal till ${esc(call.businessName)}</p>
        <h1 style="margin:4px 0 0;font-size:26px;line-height:1.2;font-weight:800;color:#151313;">${esc(heading)}</h1>
        <p style="margin:4px 0 0;font-size:14px;color:#6b6676;">${esc(formatWhen(call.startedAt))}</p>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 24px 0;">
        ${ringUpp ? `<p style="margin:0 0 10px;">
          <span style="display:block;font-size:13px;color:#6b6676;">Ring upp på</span>
          <a href="tel:${esc(ringUpp)}" style="font-size:20px;color:#7C3AED;text-decoration:none;font-weight:700;">${esc(ringUpp)}</a>
        </p>` : ''}
        <p style="margin:0;">
          <span style="display:block;font-size:13px;color:#6b6676;">${ringUpp ? 'Ringde från' : 'Telefon'}</span>
          ${telHref
            ? `<a href="tel:${esc(telHref)}" style="font-size:${ringUpp ? '16px' : '20px'};color:#7C3AED;text-decoration:none;font-weight:700;">${esc(number)}</a>`
            : `<span style="font-size:16px;color:#6b6676;">${esc(number)}</span>`}
        </p>
      </td>
    </tr>
    ${call.promisedCallback ? `<tr>
      <td style="padding:16px 24px 0;">
        <p style="margin:0;padding:12px 14px;border-radius:10px;background:#f3eefe;font-size:15px;color:#151313;">
          <span style="display:block;font-size:13px;color:#5b21b6;font-weight:700;">Utlovad återuppringning</span>
          ${esc(call.promisedCallback)}
        </p>
      </td>
    </tr>` : ''}
    ${badge || call.contactNote ? `<tr>
      <td style="padding:16px 24px 0;">
        ${badge ? `<p style="margin:0 0 4px;font-size:13px;color:#5b21b6;font-weight:700;">${esc(badge)}</p>` : ''}
        ${call.contactNote ? `<p style="margin:0;font-size:16px;font-weight:600;line-height:1.45;">${esc(call.contactNote)}</p>` : ''}
      </td>
    </tr>` : ''}
    <tr>
      <td style="padding:12px 24px 0;">
        <p style="margin:0;font-size:15px;line-height:1.6;color:#413d4a;">${esc(call.summary)}</p>
      </td>
    </tr>
    <tr>
      <td style="padding:22px 24px 26px;">
        <a href="${esc(call.url)}" style="display:inline-block;padding:13px 24px;border-radius:10px;background:#7C3AED;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;">
          Öppna samtalet i BOS
        </a>
      </td>
    </tr>
  </table>
  <p style="max-width:520px;margin:14px auto 0;font-size:11.5px;line-height:1.5;color:#8a8494;text-align:center;">
    Skickat av Loopr åt ${esc(call.businessName)}. Du får mejlet för att adressen är inställd för notiser på er Loopr-sida.
    Ändra eller stäng av under ”Ert konto”.
  </p>
</body>
</html>`

  return { subject, html, text: textLines.join('\n') }
}
