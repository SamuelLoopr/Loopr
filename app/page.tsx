import type { Metadata } from 'next'
import Image from 'next/image'
import s from './components/site/site.module.css'
import { SiteShell, CallButtons } from './components/site/SiteShell'
import { CASE, SITE_URL } from './components/site/config'

// Public start page for tryloopr.se: Loopr as a digital receptionist for small
// offices. The old agency start page lives on at /byra, unchanged.
//
// Copy rules: always "digital receptionist", no prices, short warm sentences.
// Only claims that are verified (see /sakerhet for where data is processed).

const TITLE = 'Loopr – digital receptionist som svarar när ni inte hinner'
const DESCRIPTION =
  'Loopr svarar i telefon åt ert kontor på naturlig svenska, tar ärendet och mejlar er direkt. Ring och testa själv.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    siteName: 'Loopr',
    locale: 'sv_SE',
    type: 'website',
    images: [{ url: '/og-loopr.png', width: 1200, height: 630, alt: 'Loopr – varje samtal blir besvarat' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-loopr.png'] },
}

const INCLUDED = [
  ['Svarar dygnet runt', 'Kvällar, helger och lunchtid, även när alla andra redan pratar i telefon.'],
  ['Naturlig svenska', 'En lugn och vänlig röst som förstår vad kunden vill.'],
  ['Mejl efter varje samtal', 'Namn, nummer och ärende, direkt i inkorgen.'],
  ['Översikt över alla ärenden', 'Se vilka samtal som är hanterade och vilka som väntar.'],
  ['Brådskande samtal markeras', 'Det som inte kan vänta syns först.'],
  ['Utskrifter raderas efter 30 dagar', 'GDPR-anpassat, med personuppgiftsbiträdesavtal.'],
  ['Ändringar ingår', 'Nya öppettider eller ny hälsning? Säg till, så fixar vi det.'],
] as const

const FAQ = [
  [
    'Hur låter den?',
    'Ring 076-685 13 36 och hör själv. Den pratar naturlig svenska och säger att den är en digital receptionist. Den drivs av AI.',
  ],
  [
    'Vad händer om den inte kan svara på en fråga?',
    'Den hittar aldrig på något. Den antecknar frågan och lovar att någon på kontoret ringer tillbaka. Ni får ärendet på mejl direkt.',
  ],
  [
    'Är det säkert och GDPR-anpassat?',
    'Ja. Vi skriver ett personuppgiftsbiträdesavtal med er, utskrifter raderas efter 30 dagar och bara ni och Loopr kan se era samtal i översikten. På sidan Säkerhet ser du vilka leverantörer vi använder och var data behandlas.',
  ],
  [
    'Hur kommer vi igång?',
    'Vi pratar i 15 minuter om hur ni vill att samtalen ska tas emot. Sedan bygger vi er receptionist, ni provar den, och den är igång inom en vecka.',
  ],
  [
    'Behöver vi byta telefonnummer?',
    'Nej. Ni behåller ert nummer och kopplar vidare samtalen, till exempel när ingen svarar eller efter stängning.',
  ],
  [
    'Kan den hantera brådskande ärenden?',
    'Ja. Brådskande samtal markeras tydligt i mejlet, så att ni ser dem först och kan ringa upp direkt.',
  ],
] as const

export default function HomePage() {
  return (
    <SiteShell>
      {/* 1. Hero */}
      <section className={s.hero} aria-labelledby="hero-title">
        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div>
            <p className={s.eyebrow}>Digital receptionist för kontor</p>
            <h1 id="hero-title" className={s.heroTitle}>
              Varje samtal blir besvarat, <em>även när ni inte hinner.</em>
            </h1>
            <p className={s.lead}>
              Loopr svarar i telefon när ni sitter i möte, äter lunch eller har stängt. Kunden får svar,
              och ni får ärendet på mejl.
            </p>
            <CallButtons />
            <p className={s.note}>Ringer du numret pratar du med Looprs egen digitala receptionist.</p>
          </div>
          <MailExample />
        </div>
      </section>

      {/* 2. Så fungerar det */}
      <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="sa-fungerar">
        <div className={s.wrap}>
          <p className={s.eyebrow}>Så fungerar det</p>
          <h2 id="sa-fungerar" className={s.h2}>Tre steg, varje gång någon ringer.</h2>
          <ol className={s.steps}>
            <li className={s.step}>
              <h3>Den svarar på svenska</h3>
              <p>Ni kopplar vidare samtalen ni inte hinner ta. Receptionisten svarar direkt, vänligt och lugnt.</p>
            </li>
            <li className={s.step}>
              <h3>Den tar ärendet</h3>
              <p>Den frågar vem som ringer, vad det gäller och när det passar att bli uppringd. Den hittar aldrig på svar.</p>
            </li>
            <li className={s.step}>
              <h3>Ni får ett mejl direkt</h3>
              <p>Med namn, nummer och ärende. Brådskande samtal syns först, så att ni vet vem ni ska ringa.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* 3. Kundcase */}
      <section className={s.section} aria-labelledby="kundcase">
        <div className={`${s.wrap} ${s.case}`}>
          <div>
            <p className={s.eyebrow}>Kundcase</p>
            <h2 id="kundcase" className={s.h2}>Ett serviceföretag i Göteborg</h2>
            <p className={s.lead}>
              Sedan oktober svarar Loopr när ingen på kontoret hinner. Siffrorna kommer direkt från
              samtalen.
            </p>
          </div>
          <dl className={s.figures}>
            <div className={s.figure} style={{ display: 'flex', flexDirection: 'column' }}>
              <dt>samtal besvarade i november</dt>
              <dd>{CASE.answeredInNovember}</dd>
            </div>
            <div className={s.figure} style={{ display: 'flex', flexDirection: 'column' }}>
              <dt>av samtalen längre än 30 sekunder blev ett ärende att ringa upp</dt>
              <dd>{CASE.caseShareOver30s}&nbsp;%</dd>
            </div>
            <div className={`${s.figure} ${s.figureWide}`} style={{ display: 'flex', flexDirection: 'column' }}>
              <dt>100&nbsp;% besvarade</dt>
              <dd>Sedan {CASE.everyCallSince} har varje samtal fått svar.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 4. Varför */}
      <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="varfor">
        <div className={`${s.narrow} ${s.why}`}>
          <Image
            src="/samuel.jpg"
            alt="Samuel Hallson, grundare av Loopr"
            width={320}
            height={320}
            className={s.portrait}
            sizes="160px"
          />
          <div className={s.prose}>
            <h2 id="varfor" className={s.h2}>Varför jag byggde Loopr</h2>
            <p>
              Jag heter Samuel Hallson, är 18 år och bor i Göteborg. När jag pratade med små kontor såg jag
              samma sak överallt: telefonen ringer när alla är upptagna, på lunch eller efter stängning. Ingen
              hinner svara.
            </p>
            <p>Varje missat samtal kan vara en kund som ringer någon annan i stället. Det tycker jag är onödigt.</p>
            <p>
              Därför byggde jag Loopr. Målet är enkelt: små företag ska alltid kunna svara, utan att anställa
              någon extra.
            </p>
            <p className={s.signature}>— Samuel</p>
          </div>
        </div>
      </section>

      {/* 5. Det här ingår */}
      <section className={s.section} aria-labelledby="ingar">
        <div className={s.narrow}>
          <p className={s.eyebrow}>Det här ingår</p>
          <h2 id="ingar" className={s.h2}>Allt ni behöver för att aldrig missa ett samtal.</h2>
          <ul className={s.included}>
            {INCLUDED.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="fragor">
        <div className={s.narrow}>
          <p className={s.eyebrow}>Vanliga frågor</p>
          <h2 id="fragor" className={s.h2}>Bra att veta</h2>
          <div className={s.faq}>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Avslutning */}
      <section className={`${s.section} ${s.closing}`} aria-labelledby="avslut">
        <div className={s.narrow}>
          <h2 id="avslut" className={s.h2}>Hör själv hur det låter.</h2>
          <p className={s.lead}>Ring numret och prata med receptionisten, eller boka 15 minuter med Samuel.</p>
          <CallButtons />
        </div>
      </section>
    </SiteShell>
  )
}

// Example of the call email, rebuilt in HTML with invented details only.
function MailExample() {
  return (
    <figure className={s.mailFrame} style={{ margin: 0 }}>
      <div className={s.mail} role="img" aria-label="Exempel på mejlet kontoret får efter ett samtal: ett brådskande ärende från en påhittad kund, med telefonnummer, utlovad återuppringning och en sammanfattning.">
        <div className={s.mailTop}>
          <span className={s.mailBadge}>Brådskande</span>
          <p className={s.mailMeta}>Nytt samtal till Exempelkontoret AB</p>
          <p className={s.mailName}>Karin Exempel</p>
          <p className={s.mailMeta}>tisdag 14:32</p>
        </div>
        <div className={s.mailBody}>
          <span className={s.mailLabel}>Telefon</span>
          <span className={s.mailPhone}>070-000 00 00</span>
          <p className={s.mailPromise}>
            <strong>Utlovad återuppringning</strong>
            I dag före 16
          </p>
          <p className={s.mailText}>
            Karin har en läckande kran i köket och vill boka en rörmokare så snart som möjligt. Hon är hemma hela
            eftermiddagen.
          </p>
          <span className={s.mailBtn}>Öppna samtalet</span>
        </div>
      </div>
      <figcaption className={s.mailCaption}>Så ser mejlet ut. Exemplet är påhittat.</figcaption>
    </figure>
  )
}
