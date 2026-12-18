import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../components/site/site.module.css'
import { SiteShell } from '../components/site/SiteShell'
import { CONTACT, SITE_URL } from '../components/site/config'

// DRAFT for Samuel's review. Not legal advice; have it checked before relying on it.

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Integritetspolicy – Loopr',
  description: 'Hur Loopr behandlar personuppgifter, som personuppgiftsbiträde åt kunder och för egna kontakter.',
  alternates: { canonical: '/integritetspolicy' },
  robots: { index: false }, // utkast
}

export default function PrivacyPage() {
  return (
    <SiteShell>
      <div className={`${s.narrow} ${s.doc}`}>
        <p className={s.draft} role="note">
          <strong>Utkast.</strong> Den här sidan är inte granskad ännu.
        </p>
        <h1>Integritetspolicy</h1>
        <p className={s.lead}>
          Loopr tar emot samtal åt företag. Här förklarar vi vilka personuppgifter som behandlas, varför och hur
          länge.
        </p>

        <h2>Vem ansvarar?</h2>
        <p>
          {CONTACT.company} drivs av {CONTACT.person}, org.nr {CONTACT.orgNr}, {CONTACT.place}. Kontakt:{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, {CONTACT.phoneDisplay}.
        </p>

        <h2>1. När du ringer ett företag som använder Loopr</h2>
        <p>
          Då är företaget du ringer personuppgiftsansvarigt, och Loopr är personuppgiftsbiträde. Vi behandlar bara
          uppgifterna enligt företagets instruktioner och vårt personuppgiftsbiträdesavtal.
        </p>
        <ul>
          <li><strong>Vilka uppgifter:</strong> ditt telefonnummer, ljudinspelning och utskrift av samtalet, och det du berättar, till exempel namn och ärende.</li>
          <li><strong>Varför:</strong> så att företaget kan ringa tillbaka och hjälpa dig.</li>
          <li><strong>Hur länge:</strong> ljudinspelning och utskrift raderas efter 30 dagar. Sammanfattningen av ärendet sparas i upp till 365 dagar.</li>
          <li><strong>Dina rättigheter:</strong> vänd dig till företaget du ringde. Vi hjälper dem att svara.</li>
        </ul>
        <p>Receptionisten säger i början av samtalet att den är digital.</p>

        <h2>2. När du kontaktar Loopr</h2>
        <p>
          När du ringer vår säljlinje, mejlar oss, bokar ett möte eller ber om en demo via formuläret på webbplatsen är Loopr personuppgiftsansvarigt.
        </p>
        <ul>
          <li><strong>Vilka uppgifter:</strong> namn, företag, bransch, telefonnummer, mejladress och vad vi pratat om.</li>
          <li><strong>Varför:</strong> för att svara dig, boka möten och skicka information du bett om. Rättslig grund är berättigat intresse, eller avtal om du blir kund.</li>
          <li><strong>Hur länge:</strong> utskrifter av samtal raderas efter 30 dagar. Kontaktuppgifter sparas så länge vi har kontakt, och raderas om du ber om det.</li>
          <li>Vi säljer aldrig uppgifter och ringer aldrig upp någon som inte har bett om det.</li>
        </ul>

        <h2>Leverantörer</h2>
        <p>
          Vi använder ett fåtal leverantörer för telefoni, röst, databas, drift och mejl. Några av dem behandlar
          data utanför EU. Se listan och var data behandlas på sidan <Link href="/sakerhet">Säkerhet</Link>.
        </p>

        <h2>Dina rättigheter</h2>
        <p>
          Du har rätt att få veta vilka uppgifter vi har om dig, att få dem rättade eller raderade, och att invända
          mot behandlingen. Mejla <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. Du kan också klaga hos
          Integritetsskyddsmyndigheten (IMY).
        </p>
      </div>
    </SiteShell>
  )
}
