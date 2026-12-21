import BrandLogo from '@/app/components/BrandLogo'
import Link from 'next/link'
import { Fraunces } from 'next/font/google'
import s from './v2.module.css'
import DemoRequestForm, { type DemoIndustry } from './DemoRequestForm'
import { RevealObserver } from './Reveal'
import HeroVideo from './HeroVideo'
import { CONTACT, SALES_PHONE_DISPLAY, SALES_PHONE_TEL, SITE_URL } from '../site/config'

// Branschsidorna /tandvard och /bemanning. Samma formspråk som startsidan
// (v2.module.css): mörk hero med ett påhittat samtal, ljusa sektioner, samma
// sidhuvud och sidfot. Allt innehåll kommer från sidan som anropar.

const display = Fraunces({ subsets: ['latin'], weight: ['500'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' })

export interface NicheContent {
  path: string
  industry: DemoIndustry
  eyebrow: string
  title: React.ReactNode
  lead: string
  /** Rader i samtalsillustrationen: [vem, text]. Påhittat. */
  chat: ['ai' | 'user', string][]
  chatLabel: string
  toast: string
  problemTitle: string
  problems: string[]
  flowsTitle: string
  flows: [string, string][]
  neverTitle?: string
  never?: string[]
  /** Filerna i public/video/<video>-{desktop,mobile}.*, och en beskrivning. */
  video: { name: string; label: string }
  /** Valfri sektion mellan flödena och mejlet: räkneexempel eller kundcase. */
  middle?: React.ReactNode
  mail: { badge?: string; /** Grå märkning. Rött är bara för Brådskande. */ badgeNeutral?: boolean; to: string; name: string; when: string; phone: string; promise?: string; text: string; label: string }
  /** Valfri sektion efter mejlet, t.ex. dataskydd. */
  extra?: React.ReactNode
  faq: [string, string][]
  ctaTitle: string
  ctaLead: string
  ctaButton: string
  serviceName: string
  serviceDescription: string
}

export function nicheJsonLd(c: NicheContent) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: c.serviceName,
        serviceType: 'Digital receptionist',
        description: c.serviceDescription,
        url: `${SITE_URL}${c.path}`,
        areaServed: { '@type': 'Country', name: 'Sverige' },
        provider: { '@type': 'ProfessionalService', name: 'Loopr', url: SITE_URL, telephone: SALES_PHONE_TEL },
      },
      {
        '@type': 'FAQPage',
        mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
}

export default function NichePage({ c }: { c: NicheContent }) {
  return (
    <div className={`${s.page} ${display.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(nicheJsonLd(c)) }} />
      <RevealObserver />
      <a href="#innehall" className={s.skip}>Hoppa till innehållet</a>

      <header className={s.header}>
        <div className={`${s.wrap} ${s.headerInner}`}>
          <Link href="/" aria-label="Loopr, till startsidan" className={s.logo}>
            <BrandLogo height={30} />
          </Link>
          <nav className={s.nav} aria-label="Huvudmeny">
            <Link href="/tandvard">Tandvård</Link>
            <Link href="/bemanning">Bemanning</Link>
            <a href="#fragor">Frågor</a>
          </nav>
          <a className={`${s.btn} ${s.btnSmall}`} href="#gratis-demo">Få en gratis demo</a>
        </div>
      </header>

      <main id="innehall">
        <section className={`${s.band} ${s.hero}`} aria-labelledby="hero-title">
          <div className={s.heroGlow} aria-hidden="true" />
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <div className={s.heroText}>
              <p className={s.eyebrow}>{c.eyebrow}</p>
              <h1 id="hero-title" className={s.h1}>{c.title}</h1>
              <p className={s.lead}>{c.lead}</p>
              <div className={s.actions}>
                <a className={`${s.btn} ${s.btnPrimary}`} href="#gratis-demo">{c.ctaButton}</a>
                <a className={`${s.btn} ${s.btnGhost}`} href={`tel:${SALES_PHONE_TEL}`}>Ring {SALES_PHONE_DISPLAY}</a>
              </div>
              <p className={s.note}>Ringer du numret pratar du med Looprs egen digitala receptionist.</p>
            </div>
            <figure className={s.call} aria-label={c.chatLabel}>
              <div className={s.callCard}>
                <div className={s.callTop}>
                  <span className={s.liveDot + ' ' + s.liveOn} aria-hidden="true" />
                  <span>Inkommande samtal</span>
                  <span className={s.callTime}>00:38</span>
                </div>
                <div className={s.wave} aria-hidden="true">
                  {Array.from({ length: 28 }, (_, i) => <span key={i} style={{ ['--i' as string]: i }} />)}
                </div>
                <ul className={s.bubbles} aria-hidden="true">
                  {c.chat.map(([who, text]) => <li key={text} className={who === 'ai' ? s.bAi : s.bUser}>{text}</li>)}
                </ul>
              </div>
              <div className={s.toast} aria-hidden="true">
                <span className={s.toastIcon}>✉</span>
                <span>{c.toast}</span>
              </div>
            </figure>
          </div>
        </section>

        <section className={`${s.section} ${s.videoSection}`} aria-labelledby="se-hur">
          <div className={s.wrap}>
            <p className={s.eyebrow}>Film, 18 sekunder</p>
            <h2 id="se-hur" className={s.h2}>Se hur det fungerar.</h2>
            <HeroVideo name={c.video.name} label={c.video.label} />
          </div>
        </section>

        <section className={s.section} aria-labelledby="problemet">
          <div className={s.narrow}>
            <p className={s.eyebrow} data-reveal>Problemet</p>
            <h2 id="problemet" className={s.h2} data-reveal>{c.problemTitle}</h2>
            <ul className={s.nicheList}>
              {c.problems.map(p => <li key={p} data-reveal>{p}</li>)}
            </ul>
          </div>
        </section>

        <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="floden">
          <div className={s.wrap}>
            <p className={s.eyebrow} data-reveal>Vad receptionisten tar hand om</p>
            <h2 id="floden" className={s.h2} data-reveal>{c.flowsTitle}</h2>
            <ul className={s.cards}>
              {c.flows.map(([t, d], i) => (
                <li key={t} className={s.card} data-reveal style={{ ['--d' as string]: `${(i % 2) * 80}ms` }}>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            {c.never && (
              <div className={s.doesNot} data-reveal>
                <strong>{c.neverTitle ?? 'Det här gör den aldrig'}</strong>
                <ul>{c.never.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            )}
          </div>
        </section>

        {c.middle}

        <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="mejlet">
          <div className={`${s.wrap} ${s.doesGrid}`}>
            <div>
              <p className={s.eyebrow} data-reveal>Efter samtalet</p>
              <h2 id="mejlet" className={s.h2} data-reveal>Ni får ärendet på mejl, direkt.</h2>
              <p className={s.lead} data-reveal>
                Namn, nummer och vad det gäller, i ett mejl efter varje samtal. Alla samtal finns också i en översikt
                som fungerar i mobilen, med det som brådskar överst.
              </p>
            </div>
            <figure className={s.mailFrame} data-reveal>
              <div className={s.mail} role="img" aria-label={c.mail.label}>
                <div className={s.mailTop}>
                  {c.mail.badge && <span className={`${s.mailBadge} ${c.mail.badgeNeutral ? s.mailBadgeNeutral : ''}`}>{c.mail.badge}</span>}
                  <p className={s.mailMeta}>Nytt samtal till {c.mail.to}</p>
                  <p className={s.mailName}>{c.mail.name}</p>
                  <p className={s.mailMeta}>{c.mail.when}</p>
                </div>
                <div className={s.mailBody}>
                  <span className={s.mailLabel}>Telefon</span>
                  <span className={s.mailPhone}>{c.mail.phone}</span>
                  {c.mail.promise && <p className={s.mailPromise}><strong>Utlovad återuppringning</strong> {c.mail.promise}</p>}
                  <p className={s.mailText}>{c.mail.text}</p>
                </div>
              </div>
              <figcaption className={s.mailCaption}>Så ser mejlet ut. Exemplet är påhittat.</figcaption>
            </figure>
          </div>
        </section>

        {c.extra}

        <section id="gratis-demo" className={`${s.band} ${s.demoRequest}`} aria-labelledby="gratis-demo-title">
          <div className={s.narrow}>
            <p className={s.eyebrow}>Gratis demo</p>
            <h2 id="gratis-demo-title" className={s.h2}>{c.ctaTitle}</h2>
            <p className={s.lead}>{c.ctaLead}</p>
            <DemoRequestForm industry={c.industry} submitLabel={c.ctaButton} />
          </div>
        </section>

        <section className={s.section} aria-labelledby="fragor">
          <div className={s.narrow}>
            <p className={s.eyebrow} data-reveal>Vanliga frågor</p>
            <h2 id="fragor" className={s.h2} data-reveal>Bra att veta</h2>
            <div className={s.faq}>
              {c.faq.map(([q, a]) => (
                <details key={q} data-reveal>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <p className={s.nicheMore} data-reveal>
              Priser och mer om hur det fungerar finns på <Link href="/#priser">startsidan</Link>. Andra branscher:{' '}
              <Link href="/branscher">se alla branscher</Link>.
            </p>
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
