import type { Metadata } from 'next'
import BrandLogo from '@/app/components/BrandLogo'
import Image from 'next/image'
import Link from 'next/link'
import { Fraunces } from 'next/font/google'
import s from './components/v2/v2.module.css'
import { CASE, CONTACT, HERO_AUDIO_SRC, PLANS, PRICE_INCLUDED, PRICE_TERMS, QUOTES, SALES_PHONE_DISPLAY, SALES_PHONE_TEL, SITE_URL } from './components/site/config'
import DemoRequestForm from './components/v2/DemoRequestForm'
import HeroVideo from './components/v2/HeroVideo'
import { CountUp, RevealObserver } from './components/v2/Reveal'
import { DemoSite } from './components/v2/DemoSite'

// Startsidan för tryloopr.se, version 2 (grenen webb-v2).
//
// Ljus bas med mörk hero och mörk demosektion (variant A, vald 17 dec).
//
// Demot "Testa med din egen hemsida" visas bara när Turnstile-nyckeln finns
// (NEXT_PUBLIC_TURNSTILE_SITE_KEY läses vid bygget, så det krävs en ny
// driftsättning när nyckeln läggs in) eller utanför produktion.
//
// Textregler: "digital receptionist", inga kundnamn, inga priser, inga
// påhittade siffror eller citat. Receptionisten pratar bara svenska och
// kopplar inte vidare samtal på begäran — lova inget annat.

const DEMO_ON = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) || process.env.VERCEL_ENV !== 'production'

const display = Fraunces({ subsets: ['latin'], weight: ['500'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' })

const TITLE = 'Loopr – digital receptionist som svarar när ni inte hinner'
const DESCRIPTION =
  'Digital receptionist som svarar på missade samtal åt ert företag, på naturlig svenska. Ni får ärendet på mejl direkt. Få en gratis demo med ett eget nummer.'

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
    images: [{ url: '/og-looprvoice.png', width: 1200, height: 630, alt: 'Loopr Voice – varje samtal blir besvarat' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-looprvoice.png'] },
}

const STEPS = [
  ['Ni vidarekopplar ert nummer', 'Ni ställer in i er telefon eller växel att samtal ni inte hinner ta går vidare till Loopr, till exempel efter fem signaler eller efter stängning. Ni behåller ert nummer.'],
  ['Den svarar direkt', 'En lugn röst på naturlig svenska hälsar med ert företagsnamn och säger att den är en digital receptionist.'],
  ['Den tar ärendet', 'Vem ringer, vad gäller det och när passar det att bli uppringd. Den hittar aldrig på svar.'],
  ['Ni får ett mejl', 'Direkt efter samtalet: namn, nummer och ärende. Brådskande samtal syns först.'],
] as const

const DOES = [
  ['Svarar dygnet runt', 'Kvällar, helger och lunch. Tar flera samtal samtidigt, så ingen får upptaget.'],
  ['Antecknar ärendet', 'Namn, nummer, vad det gäller och när kunden vill bli uppringd.'],
  ['Svarar på enkla frågor', 'Öppettider, adress och vad ni gör. Bara det ni har gett oss, aldrig något den hittar på.'],
  ['Markerar det som brådskar', 'Det som inte kan vänta hamnar överst i mejlet och i översikten.'],
  ['Mejlar er direkt', 'Ett tydligt mejl efter varje samtal, och alla samtal i en översikt.'],
  ['Raderar utskrifter efter 30 dagar', 'GDPR-anpassat, med personuppgiftsbiträdesavtal.'],
] as const

const DOES_NOT = [
  'Kopplar inte samtalet tillbaka till er under samtalet. Den tar ärendet och ni ringer upp.',
  'Pratar bara svenska.',
  'Hittar aldrig på priser, tider eller löften.',
] as const

const FAQ = [
  ['Hur låter den?', `Ring ${SALES_PHONE_DISPLAY}, eller be om en gratis demo med ett eget nummer som svarar som ert företag. Den pratar naturlig svenska och säger att den är en digital receptionist. Den drivs av AI.`],
  ['Vad händer om den inte kan svara på en fråga?', 'Den hittar aldrig på något. Den antecknar frågan och säger att någon ringer tillbaka. Ni får ärendet på mejl direkt.'],
  ['Kan den koppla samtalet till oss?', 'Nej. Det är ni som vidarekopplar samtal till receptionisten, inte tvärtom. Den tar ärendet och ni ringer upp när det passar. Brådskande samtal markeras så att ni ser dem först.'],
  ['Behöver vi byta telefonnummer?', 'Nej. Ni behåller ert nummer och ställer in vidarekoppling i er mobil eller växel: vid ingen svar, vid upptaget eller efter stängning. Vi hjälper er med inställningen.'],
  ['Är det säkert och GDPR-anpassat?', 'Ja. Vi skriver ett personuppgiftsbiträdesavtal med er och utskrifter raderas efter 30 dagar. På sidan Säkerhet ser du vilka leverantörer vi använder och var data behandlas.'],
  ['Hur kommer vi igång?', 'Fyll i formuläret så bygger vi en gratis demo med ett eget nummer som svarar som ert företag. Ni ringer och hör hur det låter. Vill ni fortsätta är den igång inom en vecka.'],
] as const

// Strukturerad data: organisationen och vanliga frågor (samma text som på sidan).
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: 'Loopr',
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon.png`,
      description: DESCRIPTION,
      telephone: SALES_PHONE_TEL,
      email: CONTACT.email,
      areaServed: { '@type': 'Country', name: 'Sverige' },
      address: { '@type': 'PostalAddress', addressLocality: CONTACT.place, addressCountry: 'SE' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

const kr = (n: number) => n.toLocaleString('sv-SE')

export default function HomePage() {
  return (
    <div className={`${s.page} ${display.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <RevealObserver />
      <a href="#innehall" className={s.skip}>Hoppa till innehållet</a>

      <header className={s.header}>
        <div className={`${s.wrap} ${s.headerInner}`}>
          <Link href="/" aria-label="Loopr, till startsidan" className={s.logo}>
            <BrandLogo height={30} />
          </Link>
          <nav className={s.nav} aria-label="Huvudmeny">
            <a href="#sa-fungerar">Så fungerar det</a>
            {DEMO_ON && <a href="#demo">Demo</a>}
            <a href="#fragor">Frågor</a>
          </nav>
          <a className={`${s.btn} ${s.btnSmall}`} href="#gratis-demo">Få en gratis demo</a>
        </div>
      </header>

      <main id="innehall">
        {/* Hero */}
        <section className={`${s.band} ${s.hero}`} aria-labelledby="hero-title">
          <div className={s.heroGlow} aria-hidden="true" />
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <div className={s.heroText}>
              <p className={s.eyebrow}>Digital receptionist för små företag</p>
              <h1 id="hero-title" className={s.h1}>
                Varje samtal blir besvarat, <em>även när ni inte hinner.</em>
              </h1>
              <div>
                <p className={s.specialists}>Specialister på tandvårdskliniker och bemanningsföretag</p>
                <div className={s.specialistLinks}>
                  <Link className={s.specialistLink} href="/tandvard">Tandvård <span aria-hidden="true">→</span></Link>
                  <Link className={s.specialistLink} href="/bemanning">Bemanning <span aria-hidden="true">→</span></Link>
                </div>
              </div>
              <p className={s.lead}>
                Loopr svarar i telefon när ni är hos en kund, äter lunch eller har stängt. Kunden får svar på
                svenska, och ni får ärendet på mejl.
              </p>
              <div className={s.actions}>
                <a className={`${s.btn} ${s.btnPrimary}`} href="#gratis-demo">Få en gratis demo med eget nummer</a>
                <a className={`${s.btn} ${s.btnGhost}`} href={`tel:${SALES_PHONE_TEL}`}>Ring {SALES_PHONE_DISPLAY}</a>
              </div>
              <p className={s.note}>Ringer du numret pratar du med Looprs egen digitala receptionist.</p>
              {HERO_AUDIO_SRC && (
                <figure className={s.heroAudio}>
                  <figcaption>Lyssna, 30 sekunder</figcaption>
                  <audio controls preload="none" src={HERO_AUDIO_SRC} />
                </figure>
              )}
            </div>
            <CallVisual />
          </div>
        </section>

        <div className={s.strip}>
          <ul className={s.wrap}>
            <li>Naturlig svenska</li>
            <li>Mejl efter varje samtal</li>
            <li>Ni behåller ert nummer</li>
            <li>GDPR-anpassat</li>
            <li>Igång inom en vecka</li>
          </ul>
        </div>

        {/* Film: ett påhittat samtal från början till slut */}
        <section className={`${s.section} ${s.videoSection}`} aria-labelledby="se-hur">
          <div className={s.wrap}>
            <p className={s.eyebrow}>Film, 18 sekunder</p>
            <h2 id="se-hur" className={s.h2}>Se hur det fungerar.</h2>
            <HeroVideo />
          </div>
        </section>

        {/* Branscher */}
        <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="er-bransch">
          <div className={s.wrap}>
            <p className={s.eyebrow} data-reveal>Branscher</p>
            <h2 id="er-bransch" className={s.h2} data-reveal>Byggd för er bransch.</h2>
            <p className={s.lead} data-reveal>
              Loopr fungerar för alla småföretag som missar samtal. Två branscher känner vi extra väl.
            </p>
            <div className={s.nicheGrid}>
              <Link className={s.nicheCard} href="/tandvard" data-reveal>
                <h3>Tandvårdskliniker</h3>
                <p>Avbokningar kvällen före, nya patienter och frågor när ni står vid stolen.</p>
                <ul>
                  <li>Avbokning och ombokning dygnet runt</li>
                  <li>Akuta samtal markeras och hänvisas till 1177/112</li>
                  <li>Ingen medicinsk rådgivning, inga personnummer</li>
                </ul>
                <span className={s.nicheCardMore}>Läs om tandvård →</span>
              </Link>
              <Link className={s.nicheCard} href="/bemanning" data-reveal style={{ ['--d' as string]: '90ms' }}>
                <h3>Bemanningsföretag</h3>
                <p>Kunder och kandidater som ringer när rekryterarna är ute.</p>
                <ul>
                  <li>Beställningar med behov, tid och kontakt</li>
                  <li>Kandidater med yrke och ort</li>
                  <li>&quot;Behöver någon i morgon&quot; markeras brådskande</li>
                </ul>
                <span className={s.nicheCardMore}>Läs om bemanning →</span>
              </Link>
            </div>
            <p className={s.nicheOther} data-reveal>
              Andra branscher, som hantverkare, städ och redovisning: <Link href="/branscher">se alla branscher</Link>.
            </p>
          </div>
        </section>

        {/* Så fungerar det */}
        <section className={s.section} aria-labelledby="sa-fungerar">
          <div className={s.wrap}>
            <p className={s.eyebrow} data-reveal>Så fungerar det</p>
            <h2 id="sa-fungerar" className={s.h2} data-reveal>Från ringsignal till mejl, steg för steg.</h2>
            <ol className={s.steps}>
              {STEPS.map(([t, d], i) => (
                <li key={t} className={s.step} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
                  <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Vad receptionisten gör */}
        <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="vad-den-gor">
          <div className={`${s.wrap} ${s.doesGrid}`}>
            <div>
              <p className={s.eyebrow} data-reveal>Vad receptionisten gör</p>
              <h2 id="vad-den-gor" className={s.h2} data-reveal>En receptionist som aldrig går på lunch.</h2>
              <ul className={s.cards}>
                {DOES.map(([t, d], i) => (
                  <li key={t} className={s.card} data-reveal style={{ ['--d' as string]: `${(i % 2) * 80}ms` }}>
                    <strong>{t}</strong>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className={s.doesNot} data-reveal>
                <strong>Det här gör den inte</strong>
                <ul>{DOES_NOT.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </div>
            <div data-reveal>
              <MailExample />
            </div>
          </div>
        </section>

        {/* Demo — dold i produktion tills Turnstile-nycklarna finns */}
        {DEMO_ON && (
        <section id="demo" className={`${s.band} ${s.demo}`} aria-labelledby="demo-title">
          <div className={`${s.wrap} ${s.demoGrid}`}>
            <div>
              <p className={s.eyebrow} data-reveal>Testa med er egen hemsida</p>
              <h2 id="demo-title" className={s.h2} data-reveal>Hör hur er receptionist skulle låta.</h2>
              <p className={s.lead} data-reveal>
                Skriv in er webbadress. Vi läser vad ni gör, era öppettider och kontaktuppgifter, och bygger en
                tillfällig receptionist. Sedan pratar du med den i webbläsaren, som om du ringde till ert eget företag.
              </p>
            </div>
            <div data-reveal>
              <DemoSite />
            </div>
          </div>
        </section>
        )}

        {/* Kundcase */}
        <section className={s.section} aria-labelledby="kundcase">
          <div className={s.wrap}>
            <p className={s.eyebrow} data-reveal>Kundcase</p>
            <h2 id="kundcase" className={s.h2} data-reveal>Ett serviceföretag{CASE.place ? ` i ${CASE.place}` : ''}</h2>
            <p className={s.lead} data-reveal>
              Receptionisten svarar när ingen på kontoret hinner. Siffrorna kommer direkt från samtalen.
            </p>
            <dl className={s.figures}>
              <div className={s.figure} data-reveal>
                <dd><CountUp to={CASE.answeredInNovember} /></dd>
                <dt>samtal besvarade i november, av {CASE.answeredInNovemberTotal} inkomna</dt>
              </div>
              <div className={s.figure} data-reveal style={{ ['--d' as string]: '90ms' }}>
                <dd><CountUp to={CASE.caseShareOver30s} suffix={'\u00a0%'} /></dd>
                <dt>av samtalen längre än 30 sekunder i november blev ett ärende att ringa upp ({CASE.caseOver30sCount} av {CASE.caseOver30sTotal}).</dt>
              </div>
              <div className={s.figure} data-reveal style={{ ['--d' as string]: '180ms' }}>
                <dd><CountUp to={CASE.answeredSinceShare} suffix={'\u00a0%'} /></dd>
                <dt>av samtalen besvarade {CASE.answeredSince}–{CASE.answeredUntil} ({CASE.answeredSinceCount} av {CASE.answeredSinceTotal})</dt>
              </div>
            </dl>
            {QUOTES.length > 0 && (
              <div className={s.quotes}>
                {QUOTES.map(q => (
                  <blockquote key={q.text} data-reveal>
                    <p>”{q.text}”</p>
                    <footer>{q.who}</footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Gratis demo med eget nummer */}
        <section id="gratis-demo" className={`${s.band} ${s.demoRequest}`} aria-labelledby="gratis-demo-title">
          <div className={s.narrow}>
            <p className={s.eyebrow}>Gratis demo</p>
            <h2 id="gratis-demo-title" className={s.h2}>Få ett eget demonummer som svarar som ert företag.</h2>
            <p className={s.lead}>
              Vi bygger en demo med ert företagsnamn och ett eget telefonnummer. Ni ringer och hör hur det låter för
              era kunder. Det kostar ingenting och ni binder er inte till något.
            </p>
            <DemoRequestForm />
          </div>
        </section>

        {/* Priser */}
        <section id="priser" className={s.section} aria-labelledby="pris">
          <div className={s.wrap}>
            <p className={s.eyebrow}>Priser</p>
            <h2 id="pris" className={s.h2}>Från {kr(PLANS[0].price)} kr/mån.</h2>
            <p className={s.lead}>Alla priser exklusive moms. Ett samtal är i snitt ca 1 minut.</p>
            <ul className={s.plans}>
              {PLANS.map(p => (
                <li key={p.name} className={`${s.plan} ${p.popular ? s.planPopular : ''}`}>
                  {p.popular && <span className={s.planBadge}>Mest valt</span>}
                  <h3>{p.name}</h3>
                  <p className={s.planPrice}><strong>{kr(p.price)}</strong> kr/mån</p>
                  <p>{p.minutes} min ingår</p>
                  <p className={s.planExtra}>{p.extra}</p>
                </li>
              ))}
            </ul>
            <p className={s.planTerms}>
              Startavgift {kr(PRICE_TERMS.setupFee)} kr. Bindningstid {PRICE_TERMS.bindingMonths} månader.
              {' '}{PRICE_TERMS.changesIncluded} ändringar per månad ingår, därefter {PRICE_TERMS.extraChangeFee} kr per ändring.
            </p>
            <h3 className={s.planIncludedTitle}>Ingår i alla</h3>
            <ul className={s.planIncluded}>
              {PRICE_INCLUDED.map(x => <li key={x}>{x}</li>)}
            </ul>
            <div className={s.actions}>
              <a className={`${s.btn} ${s.btnPrimary}`} href="#gratis-demo">Få en gratis demo med eget nummer</a>
            </div>
          </div>
        </section>

        {/* Varför */}
        <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="varfor">
          <div className={`${s.narrow} ${s.why}`} data-reveal>
            <Image src="/samuel.jpg" alt="Samuel Hallson, grundare av Loopr" width={320} height={320} className={s.portrait} sizes="140px" />
            <div className={s.prose}>
              <h2 id="varfor" className={s.h2}>Varför jag byggde Loopr</h2>
              <p>
                Jag heter Samuel Hallson, är 18 år och bor i Göteborg. När jag pratade med små företag såg jag samma
                sak överallt: telefonen ringer när alla är upptagna, på lunch eller efter stängning.
              </p>
              <p>Varje missat samtal kan vara en kund som ringer någon annan i stället. Därför byggde jag Loopr.</p>
              <p className={s.signature}>— Samuel</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={s.section} aria-labelledby="fragor">
          <div className={s.narrow}>
            <p className={s.eyebrow} data-reveal>Vanliga frågor</p>
            <h2 id="fragor" className={s.h2} data-reveal>Bra att veta</h2>
            <div className={s.faq}>
              {FAQ.map(([q, a]) => (
                <details key={q} data-reveal>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Avslutning */}
        <section className={`${s.band} ${s.closing}`} aria-labelledby="avslut">
          <div className={s.narrow} data-reveal>
            <h2 id="avslut" className={s.h2}>Hör själv hur det låter.</h2>
            <p className={s.lead}>Få en gratis demo med ett eget nummer, eller ring och prata med Looprs receptionist direkt.</p>
            <div className={s.actions}>
              <a className={`${s.btn} ${s.btnPrimary}`} href="#gratis-demo">Få en gratis demo med eget nummer</a>
              <a className={`${s.btn} ${s.btnGhost}`} href={`tel:${SALES_PHONE_TEL}`}>Ring {SALES_PHONE_DISPLAY}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footerGrid}`}>
          <div>
            <BrandLogo height={28} className={s.footerLogo} />
            <p><strong>{CONTACT.company}</strong></p>
            <p>{CONTACT.person} · {CONTACT.place}</p>
            <p>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> · <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
            </p>
          </div>
          <nav aria-label="Sidfot">
            <Link href="/tandvard">Tandvård</Link>
            <Link href="/bemanning">Bemanning</Link>
            <Link href="/branscher">Branscher</Link>
            <Link href="/integritetspolicy">Integritetspolicy</Link>
            <Link href="/sakerhet">Säkerhet</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

// Samtalsvisualisering i hero: ren CSS, ingen JS. Ljudvågen och bubblorna
// animeras med keyframes och står still med prefers-reduced-motion.
function CallVisual() {
  return (
    <figure className={s.call} aria-label="Illustration av ett samtal: receptionisten svarar, tar ärendet och ett mejl skickas till kontoret. Exemplet är påhittat.">
      <div className={s.callCard}>
        <div className={s.callTop}>
          <span className={s.liveDot + ' ' + s.liveOn} aria-hidden="true" />
          <span>Inkommande samtal</span>
          <span className={s.callTime}>00:42</span>
        </div>
        <div className={s.wave} aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => <span key={i} style={{ ['--i' as string]: i }} />)}
        </div>
        <ul className={s.bubbles} aria-hidden="true">
          <li className={s.bAi}>Hej och välkommen till Exempelkontoret! Vad gäller ditt ärende?</li>
          <li className={s.bUser}>Jag vill boka en tid nästa vecka.</li>
          <li className={s.bAi}>Då antecknar jag det. Någon ringer upp dig i eftermiddag.</li>
        </ul>
      </div>
      <div className={s.toast} aria-hidden="true">
        <span className={s.toastIcon}>✉</span>
        <span><strong>Nytt ärende</strong> · Bokning nästa vecka</span>
      </div>
    </figure>
  )
}

function MailExample() {
  return (
    <figure className={s.mailFrame}>
      <div className={s.mail} role="img" aria-label="Exempel på mejlet ni får efter ett samtal: ett brådskande ärende från en påhittad kund, med telefonnummer, utlovad återuppringning och en sammanfattning.">
        <div className={s.mailTop}>
          <span className={s.mailBadge}>Brådskande</span>
          <p className={s.mailMeta}>Nytt samtal till Exempelkontoret AB</p>
          <p className={s.mailName}>Karin Exempel</p>
          <p className={s.mailMeta}>tisdag 14:32</p>
        </div>
        <div className={s.mailBody}>
          <span className={s.mailLabel}>Telefon</span>
          <span className={s.mailPhone}>070-000 00 00</span>
          <p className={s.mailPromise}><strong>Utlovad återuppringning</strong> I dag före 16</p>
          <p className={s.mailText}>
            Karin har en läckande kran i köket och vill boka en rörmokare så snart som möjligt. Hon är hemma hela
            eftermiddagen.
          </p>
        </div>
      </div>
      <figcaption className={s.mailCaption}>Så ser mejlet ut. Exemplet är påhittat.</figcaption>
    </figure>
  )
}
