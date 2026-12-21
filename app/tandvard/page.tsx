import type { Metadata } from 'next'
import Link from 'next/link'
import NichePage, { type NicheContent } from '../components/v2/NichePage'
import s from '../components/v2/v2.module.css'
import { PLANS, SITE_URL } from '../components/site/config'

// /tandvard — digital receptionist för tandvårdskliniker.
//
// Dataskyddstexten (DATASKYDD) säger bara det som stämmer i dag: databasen i
// EU, utskrifter raderas efter 30 dagar (gallringen körs varje natt), PUB-avtal.
// Den lovar INTE att röstdata stannar i EU: röst och AI hos leverantörer i USA.

const TITLE = 'Telefonsvar för tandläkare – digital receptionist för tandvård | Loopr'
const DESCRIPTION =
  'Missade samtal i tandvården blir avbokningar som ingen hinner fylla. Looprs digitala receptionist tar avbokningar, nya patienter och frågor dygnet runt, på svenska.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/tandvard` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/tandvard`, locale: 'sv_SE', type: 'website',
    images: [{ url: '/og-tandvard.png', width: 1200, height: 630, alt: 'Loopr Voice' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-tandvard.png'] },
}

const STANDARD = PLANS.find(p => p.popular) ?? PLANS[1]
const kr = (n: number) => n.toLocaleString('sv-SE')

const DATASKYDD: [string, string][] = [
  ['Databasen ligger i EU', 'Samtalens utskrifter och sammanfattningar lagras hos Supabase i Irland.'],
  ['Utskrifter raderas efter 30 dagar', 'Utskriften av samtalet raderas automatiskt efter 30 dagar. Sammanfattningen av ärendet sparas i upp till 365 dagar.'],
  ['Personuppgiftsbiträdesavtal', 'Kliniken är personuppgiftsansvarig och Loopr är personuppgiftsbiträde. Vi skriver ett PUB-avtal innan receptionisten börjar svara.'],
  ['Inga personnummer, inga symtom', 'Receptionisten frågar inte efter personnummer och inte om symtom.'],
  ['Leverantörer utanför EU', 'Själva samtalet (rösten) och sammanfattningen hanteras av leverantörer i USA. Vilka de är och var data behandlas står på sidan Säkerhet.'],
]

const c: NicheContent = {
  path: '/tandvard',
  industry: 'Tandvård',
  eyebrow: 'Digital receptionist för tandvårdskliniker',
  title: <>Ingen tid ska bli tom <em>för att ingen hann svara.</em></>,
  lead:
    'Patienter ringer när ni har en patient i stolen, när telefontiden är slut och kvällen före sin tid. Loopr svarar direkt, tar avbokningen eller frågan och mejlar er, så att ni kan fylla tiden.',
  video: { name: 'tandvard', label: 'Film: en patient ringer Tandkliniken kvällen före för att avboka, den digitala receptionisten tar namn, nummer och tid, avbokningen kommer på mejl och tiden syns som ledig i översikten. Exemplet är påhittat.' },
  chat: [
    ['ai', 'Tandkliniken, du pratar med den digitala receptionisten. Vad gäller det?'],
    ['user', 'Jag behöver avboka min tid i morgon klockan tio.'],
    ['ai', 'Det ordnar jag. Vill du att någon ringer upp med en ny tid?'],
  ],
  chatLabel: 'Illustration av ett samtal: en patient avbokar sin tid och receptionisten tar ärendet. Exemplet är påhittat.',
  toast: 'Avbokning · i morgon 10:00',
  problemTitle: 'Missade samtal blir tomma tider.',
  problems: [
    'Telefontiden är kort, och resten av dagen står alla vid stolen.',
    'Den som vill avboka kvällen före kommer inte fram, och tiden står tom.',
    'Nya patienter som inte kommer fram ringer nästa klinik.',
  ],
  flowsTitle: 'Det receptionisten tar hand om, dygnet runt.',
  flows: [
    ['Avbokning och ombokning', 'Tar namn, nummer och vilken tid det gäller, och om patienten vill ha en ny tid. Ni får det direkt, även klockan 22 kvällen före.'],
    ['Akuta samtal', 'Låter det akut markeras samtalet som brådskande och hamnar överst. Patienten hänvisas till 1177, och till 112 vid livsfara.'],
    ['Nya patienter', 'Namn, nummer och vad de söker för, så att ni kan ringa upp och boka.'],
    ['Vanliga frågor', 'Öppettider, adress och det ni har gett oss. Den hittar aldrig på något.'],
  ],
  neverTitle: 'Det här gör den aldrig',
  never: [
    'Ger inga medicinska råd.',
    'Frågar inte om symtom.',
    'Frågar inte efter personnummer.',
    'Bokar inte i ert journalsystem. Ni bokar om själva.',
  ],
  middle: (
    <section className={s.section} aria-labelledby="rakna">
      <div className={s.narrow}>
        <p className={s.eyebrow} data-reveal>Räkneexempel</p>
        <h2 id="rakna" className={s.h2} data-reveal>Två räddade tider i månaden betalar receptionisten.</h2>
        <div className={s.calc} data-reveal>
          <span className={s.calcTag}>Exempel</span>
          <dl className={s.calcRows}>
            <div><dt>En tid som fylls i stället för att stå tom</dt><dd>ca 1 000 kr</dd></div>
            <div><dt>Två räddade tider i månaden</dt><dd>ca 2 000 kr</dd></div>
            <div><dt>Standard, {STANDARD.minutes} min ingår</dt><dd>{kr(STANDARD.price)} kr/mån</dd></div>
          </dl>
          <p className={s.calcNote}>
            Ett räkneexempel, inte ett löfte. Vad en tid är värd och hur många ni fyller beror på er klinik. Priser
            exklusive moms.
          </p>
        </div>
      </div>
    </section>
  ),
  mail: {
    badge: 'Avbokning',
    badgeNeutral: true,
    to: 'Tandkliniken',
    name: 'Anna Berg',
    when: 'måndag 21:14',
    phone: '070-123 45 67',
    promise: 'I morgon förmiddag',
    text: 'Anna avbokar sin tid i morgon kl 10:00. Hon vill ha en ny tid nästa vecka, helst på förmiddagen.',
    label: 'Exempel på mejlet kliniken får: en påhittad patient avbokar sin tid i morgon kl 10:00 och vill ha en ny tid.',
  },
  extra: (
    <section className={s.section} aria-labelledby="dataskydd">
      <div className={s.narrow}>
        <p className={s.eyebrow} data-reveal>Dataskydd</p>
        <h2 id="dataskydd" className={s.h2} data-reveal>Så hanteras patienternas uppgifter.</h2>
        <ul className={s.privacy}>
          {DATASKYDD.map(([t, d]) => (
            <li key={t} data-reveal><strong>{t}</strong><span>{d}</span></li>
          ))}
        </ul>
        <p className={s.nicheMore} data-reveal>
          Läs mer på <Link href="/sakerhet">Säkerhet</Link> och i <Link href="/integritetspolicy">integritetspolicyn</Link>.
        </p>
      </div>
    </section>
  ),
  faq: [
    ['Hur hanteras patientdata?', 'Utskrifter och sammanfattningar lagras i EU och utskriften raderas efter 30 dagar. Vi skriver ett personuppgiftsbiträdesavtal med kliniken. Receptionisten frågar inte efter personnummer eller symtom. Rösten och sammanfattningen hanteras av leverantörer i USA, se sidan Säkerhet.'],
    ['Hur fungerar vidarekopplingen?', 'Ni behåller klinikens nummer och ställer in vidarekoppling i växeln eller mobilen: när ingen svarar, när det är upptaget eller utanför telefontiden. Vi hjälper er med inställningen.'],
    ['Kopplas den till vårt journalsystem?', 'Nej. Den bokar inte och läser inte i journalsystemet. Ni får avbokningen och önskemålet om ny tid på mejl och i översikten, och bokar om i ert eget system.'],
    ['Vad händer vid ett akut samtal?', 'Receptionisten ger inga medicinska råd. Låter det akut markeras samtalet som brådskande så att ni ser det först, och patienten hänvisas till 1177, och till 112 vid livsfara.'],
    ['Säger den att den är en AI?', 'Ja. Den säger att den är en digital receptionist, och frågar patienten om den är en AI, svarar den ärligt.'],
    ['Vad kostar det?', `Från ${kr(PLANS[0].price)} kr/mån exklusive moms. De flesta väljer Standard för ${kr(STANDARD.price)} kr/mån. Alla priser finns på startsidan.`],
  ],
  ctaTitle: 'Få en gratis demo för er klinik.',
  ctaLead:
    'Vi bygger en demo med klinikens namn och ett eget telefonnummer. Ring och hör hur det låter för era patienter. Det kostar ingenting och ni binder er inte till något.',
  ctaButton: 'Få en gratis demo för er klinik',
  serviceName: 'Digital receptionist för tandvårdskliniker',
  serviceDescription: DESCRIPTION,
}

export default function TandvardPage() {
  return <NichePage c={c} />
}
