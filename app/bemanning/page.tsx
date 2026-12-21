import type { Metadata } from 'next'
import NichePage, { type NicheContent } from '../components/v2/NichePage'
import s from '../components/v2/v2.module.css'
import { CASE, PLANS, SITE_URL } from '../components/site/config'

// /bemanning — digital receptionist för bemanningsföretag. Kundcaset är samma
// verifierade siffror som på startsidan (CASE), utan ort och namn.

const TITLE = 'Telefonsvar för bemanningsföretag – digital receptionist | Loopr'
const DESCRIPTION =
  'Kunder och kandidater ringer när rekryterarna är ute. Looprs digitala receptionist tar beställningar, kandidater och frånvaroanmälningar dygnet runt och markerar det som brådskar.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/bemanning` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/bemanning`, locale: 'sv_SE', type: 'website',
    images: [{ url: '/og-bemanning.png', width: 1200, height: 630, alt: 'Loopr Voice' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-bemanning.png'] },
}

const kr = (n: number) => n.toLocaleString('sv-SE')

const c: NicheContent = {
  path: '/bemanning',
  industry: 'Bemanning',
  eyebrow: 'Digital receptionist för bemanningsföretag',
  title: <>Missa aldrig en beställning <em>för att alla var ute.</em></>,
  lead:
    'Kunder som behöver folk i morgon och kandidater som söker jobb ringer när rekryterarna är hos kund eller i intervju. Loopr svarar direkt, tar ärendet och markerar det som brådskar.',
  video: { name: 'bemanning', label: 'Film: en kund ringer Bemanningsfirman och behöver två lagerarbetare i morgon, ärendet markeras som brådskande, kommer på mejl och syns i översikten. Exemplet är påhittat.' },
  chat: [
    ['ai', 'Hej, du pratar med den digitala receptionisten. Vad gäller det?'],
    ['user', 'Vi behöver två lagerarbetare i morgon, sju till fyra.'],
    ['ai', 'Jag noterar det som brådskande. En rekryterare ringer upp dig inom kort.'],
  ],
  chatLabel: 'Illustration av ett samtal: en kund beställer två lagerarbetare till i morgon och ärendet markeras som brådskande. Exemplet är påhittat.',
  toast: 'Brådskande · 2 lagerarbetare i morgon',
  problemTitle: 'Telefonen ringer när rekryterarna är upptagna.',
  problems: [
    'Kunden som behöver personal i morgon ringer nästa bemanningsföretag om ingen svarar.',
    'Kandidater som inte kommer fram söker sig någon annanstans.',
    'Frånvaro från personal ute på uppdrag måste nå er direkt, även tidigt på morgonen.',
  ],
  flowsTitle: 'Det receptionisten tar hand om, dygnet runt.',
  flows: [
    ['Kund som behöver personal', 'Företag, vad de behöver, när och vem ni ska kontakta. "Behöver någon i morgon" markeras som brådskande.'],
    ['Kandidat som söker jobb', 'Namn, nummer, yrke och ort, så att rekryteraren kan ringa upp.'],
    ['Frånvaro från personal på uppdrag', 'Vem, vilket uppdrag och från när. Den frågar inte varför eller om symtom.'],
    ['Övrigt', 'Allt annat antecknas med namn och nummer. Den hittar aldrig på svar.'],
  ],
  middle: (
    <section className={s.section} aria-labelledby="kundcase">
      <div className={s.wrap}>
        <p className={s.eyebrow} data-reveal>Kundcase</p>
        <h2 id="kundcase" className={s.h2} data-reveal>Ett bemanningsföretag</h2>
        <p className={s.lead} data-reveal>
          Receptionisten svarar när ingen på kontoret hinner. Siffrorna kommer direkt från samtalen.
        </p>
        <dl className={s.figures}>
          <div className={s.figure} data-reveal>
            <dd>{CASE.answeredInNovember}</dd>
            <dt>samtal besvarade i november, av {CASE.answeredInNovemberTotal} inkomna</dt>
          </div>
          <div className={s.figure} data-reveal style={{ ['--d' as string]: '90ms' }}>
            <dd>{CASE.caseShareOver30s}{'\u00a0%'}</dd>
            <dt>av samtalen längre än 30 sekunder i november blev ett ärende att ringa upp ({CASE.caseOver30sCount} av {CASE.caseOver30sTotal}).</dt>
          </div>
          <div className={s.figure} data-reveal style={{ ['--d' as string]: '180ms' }}>
            <dd>{CASE.answeredSinceShare}{'\u00a0%'}</dd>
            <dt>av samtalen besvarade {CASE.answeredSince}–{CASE.answeredUntil} ({CASE.answeredSinceCount} av {CASE.answeredSinceTotal})</dt>
          </div>
        </dl>
      </div>
    </section>
  ),
  mail: {
    badge: 'Brådskande',
    to: 'Bemanningsföretaget',
    name: 'Erik Lund, Byggvaror AB',
    when: 'tisdag 06:52',
    phone: '070-234 56 78',
    promise: 'Inom en timme',
    text: 'Erik behöver två lagerarbetare i morgon kl 07–16. Han vill bli uppringd så snart som möjligt för att bekräfta.',
    label: 'Exempel på mejlet bemanningsföretaget får: en påhittad kund beställer två lagerarbetare till i morgon, markerat som brådskande.',
  },
  faq: [
    ['Kan den skilja på kunder och kandidater?', 'Ja. Den frågar vad samtalet gäller och tar rätt uppgifter: behov och tid från en kund, yrke och ort från en kandidat. Ni ser vilken sort ärende det är i mejlet och översikten.'],
    ['Hur märks det som brådskar?', 'Säger kunden att de behöver någon i dag eller i morgon markeras ärendet som brådskande. Det hamnar överst i mejlet och i översikten.'],
    ['Kan personal sjukanmäla sig?', 'De kan anmäla frånvaro: vem, vilket uppdrag och från när. Receptionisten frågar inte om orsaken eller symtom.'],
    ['Kan den koppla samtalet till en rekryterare?', 'Nej. Den tar ärendet och ni ringer upp. Brådskande samtal markeras så att ni ser dem först.'],
    ['Hur fungerar vidarekopplingen?', 'Ni behåller ert nummer och ställer in vidarekoppling i växeln eller mobilen: när ingen svarar, när det är upptaget eller efter kontorstid. Vi hjälper er med inställningen.'],
    ['Vad kostar det?', `Från ${kr(PLANS[0].price)} kr/mån exklusive moms. Alla priser finns på startsidan.`],
  ],
  ctaTitle: 'Få en gratis demo för ert bemanningsföretag.',
  ctaLead:
    'Vi bygger en demo med ert företagsnamn och ett eget telefonnummer. Ring och hör hur det låter för era kunder och kandidater. Det kostar ingenting och ni binder er inte till något.',
  ctaButton: 'Få en gratis demo för ert bemanningsföretag',
  serviceName: 'Digital receptionist för bemanningsföretag',
  serviceDescription: DESCRIPTION,
}

export default function BemanningPage() {
  return <NichePage c={c} />
}
