import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase-server'
import { isEmailConfigured, sendEmail } from '@/lib/email'
import { LEAD_STATUS } from '@/lib/lead-status'

// "Få en gratis demo med eget nummer" på startsidan. Sparar en lead i samma
// CRM-lista som säljlinjen och mejlar samma adress som säljlinjens notiser.
// Rör inga agenter, nummer eller samtal. Hastighetsbegränsas i middleware
// (lib/rate-limit.ts, gruppen demo-request).

export const runtime = 'nodejs'

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : ''

function swedishPhone(raw: string): string | null {
  const d = raw.replace(/[\s\-()]/g, '')
  const e164 = d.startsWith('+') ? d : d.startsWith('00') ? `+${d.slice(2)}` : d.startsWith('0') ? `+46${d.slice(1)}` : null
  return e164 && /^\+\d{8,15}$/.test(e164) ? e164 : null
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Ogiltig förfrågan.' }, { status: 400 })

  // Robotfällan: fylls bara i av robotar. Svara som om allt gick bra.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true })

  const name = clean(body.name, 80)
  const company = clean(body.company, 120)
  const industry = clean(body.industry, 80)
  const phone = swedishPhone(clean(body.phone, 30))
  if (!name || !company || !industry) return NextResponse.json({ error: 'Fyll i alla fält.' }, { status: 400 })
  if (!phone) return NextResponse.json({ error: 'Telefonnumret ser inte rätt ut.' }, { status: 400 })

  const supabase = createSupabaseServiceClient()
  const { data: sales } = await supabase.from('agents').select('crm_list_id, notification_email').eq('kind', 'sales').limit(1).maybeSingle()

  const day = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Stockholm' })
  const { error } = await supabase.from('leads').insert({
    list_id: (sales?.crm_list_id as string | null) ?? null,
    name, business: company, phone, industry,
    status: LEAD_STATUS.ATT_KONTAKTA, source: 'webb_demo', channel: 'webb',
    notes: `${day}: Vill ha gratis demo med eget nummer (formuläret på tryloopr.se).`,
  })
  if (error) {
    console.error(`[demo-request] Kunde inte spara leadet: ${error.message}`)
    return NextResponse.json({ error: 'Det gick inte att skicka just nu. Ring oss gärna i stället.' }, { status: 500 })
  }

  const to = sales?.notification_email as string | null
  if (to && isEmailConfigured().ok) {
    const text = `Ny demoförfrågan från webben\n\nNamn: ${name}\nFöretag: ${company}\nBransch: ${industry}\nTelefon: ${phone}\n\nLeaden ligger i CRM:et med status Att kontakta.`
    const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    const html = `<p><strong>Ny demoförfrågan från webben</strong></p><p>Namn: ${esc(name)}<br>Företag: ${esc(company)}<br>Bransch: ${esc(industry)}<br>Telefon: ${esc(phone)}</p><p>Leaden ligger i CRM:et med status Att kontakta.</p>`
    const sent = await sendEmail({ to, subject: `Demoförfrågan: ${company}`, text, html })
    if (sent.status !== 'sent') console.error('[demo-request] Mejlet gick inte iväg')
  }
  // Numret loggas bara med de fyra sista siffrorna.
  console.log(`[demo-request] Ny lead från webben (…${phone.slice(-4)})`)
  return NextResponse.json({ ok: true })
}
