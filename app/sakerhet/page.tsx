import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../components/site/site.module.css'
import { SiteShell } from '../components/site/SiteShell'
import { CONTACT, SITE_URL } from '../components/site/config'

// DRAFT for Samuel's review. Every location below was checked against the
// code and the providers' settings on 30 Nov 2026; "kontrolleras" means it
// could not be verified and must be confirmed before this page is relied on.

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Säkerhet – Loopr',
  description: 'Hur Loopr skyddar samtal och personuppgifter: lagringstid, åtkomst och underbiträden.',
  alternates: { canonical: '/sakerhet' },
  robots: { index: false }, // utkast
}

const SUBPROCESSORS: { name: string; role: string; data: string; where: string; check?: boolean }[] = [
  {
    name: '46elks',
    role: 'Telefoni: tar emot samtalet och kopplar det vidare',
    data: 'Telefonnummer, tid och längd på samtalet',
    where: 'Sverige',
    check: true,
  },
  {
    name: 'ElevenLabs',
    role: 'Röst och samtal: gör om tal till text, formulerar svar och talar',
    data: 'Ljudinspelning och utskrift av samtalet (sparas i 30 dagar)',
    where: 'USA',
  },
  {
    name: 'Anthropic',
    role: 'Sammanfattar samtalet till mejlet och översikten',
    data: 'Utskrift av samtalet',
    where: 'USA',
  },
  {
    name: 'Supabase',
    role: 'Databas för konton, samtal och ärenden',
    data: 'Sammanfattningar, ärenden, utskrifter (i 30 dagar)',
    where: 'Irland (EU)',
  },
  {
    name: 'Vercel',
    role: 'Drift av webbplatsen och översikten',
    data: 'Data passerar när sidor visas och i serverfunktioner',
    where: 'kontrolleras (troligen USA)',
    check: true,
  },
  {
    name: 'Resend',
    role: 'Skickar mejlet efter varje samtal',
    data: 'Mejladress, namn, nummer och ärende',
    where: 'Irland (EU)',
  },
]

export default function SecurityPage() {
  return (
    <SiteShell>
      <div className={`${s.narrow} ${s.doc}`}>
        <p className={s.draft} role="note">
          <strong>Utkast.</strong> Den här sidan är inte granskad ännu. Uppgifter märkta “kontrolleras” är inte
          verifierade.
        </p>
        <h1>Säkerhet</h1>
        <p className={s.lead}>
          Samtal innehåller personuppgifter. Så här skyddar vi dem, hur länge de sparas och vilka leverantörer
          som hjälper oss.
        </p>

        <h2>Lagringstid</h2>
        <ul>
          <li>Utskrifter och ljudinspelningar av samtal raderas efter 30 dagar, både hos Loopr och hos ElevenLabs.</li>
          <li>Sammanfattningen av ärendet sparas i upp till 365 dagar, så att ni kan se historiken i översikten.</li>
          <li>Raderingen körs automatiskt varje natt.</li>
        </ul>

        <h2>Åtkomst</h2>
        <ul>
          <li>Bara inloggade användare på ert konto ser era samtal. Varje konto ser bara sina egna uppgifter.</li>
          <li>All trafik går krypterat över HTTPS.</li>
          <li>Inom Loopr har bara Samuel Hallson tillgång, för support och felsökning.</li>
        </ul>

        <h2>Underbiträden</h2>
        <p>Det här är leverantörerna som behandlar personuppgifter åt Loopr, och var behandlingen sker.</p>
        <div style={{ overflowX: 'auto' }}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Leverantör</th>
                <th scope="col">Vad den gör</th>
                <th scope="col">Var</th>
              </tr>
            </thead>
            <tbody>
              {SUBPROCESSORS.map((p) => (
                <tr key={p.name}>
                  <th scope="row" style={{ textTransform: 'none', letterSpacing: 0, fontSize: 15, color: 'var(--ink)' }}>
                    {p.name}
                  </th>
                  <td>
                    {p.role}
                    <br />
                    <span className={s.small}>{p.data}</span>
                  </td>
                  <td className={p.check ? s.check : undefined}>{p.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          För leverantörer utanför EU sker överföringen med stöd av EU-kommissionens standardavtalsklausuler eller
          EU–US Data Privacy Framework. <span className={s.check}>(kontrolleras per leverantör)</span>
        </p>

        <h2>Frågor</h2>
        <p>
          Kontakta {CONTACT.person}, <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. Läs också vår{' '}
          <Link href="/integritetspolicy">integritetspolicy</Link>.
        </p>
      </div>
    </SiteShell>
  )
}
