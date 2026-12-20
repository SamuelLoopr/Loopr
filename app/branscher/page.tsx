import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../components/site/site.module.css'
import { SiteShell, CallButtons } from '../components/site/SiteShell'
import { SITE_URL } from '../components/site/config'
import { INDUSTRIES, CITIES, OWN_PAGE } from '@/content'

const TITLE = 'Digital receptionist för er bransch'
const DESCRIPTION =
  'Se hur Loopr svarar i telefon åt hantverkare, bemanningsföretag, kliniker och kontor. Välj bransch eller stad och läs hur det fungerar hos er.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${TITLE} | Loopr`,
  description: DESCRIPTION,
  alternates: { canonical: '/branscher' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/branscher', siteName: 'Loopr', locale: 'sv_SE', type: 'website' },
}

export default function IndustriesOverview() {
  const sorted = [...INDUSTRIES].sort((a, b) => a.name.localeCompare(b.name, 'sv'))
  return (
    <SiteShell>
      <section className={s.hero} aria-labelledby="sidrubrik">
        <div className={s.narrow}>
          <p className={s.eyebrow}>Branscher</p>
          <h1 id="sidrubrik" className={s.heroTitle} style={{ fontSize: 'clamp(34px, 7vw, 54px)' }}>{TITLE}</h1>
          <p className={s.lead}>
            Varje bransch missar samtal av olika skäl. Här ser du vilka samtal receptionisten tar hos just er, och hur
            det kan låta.
          </p>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="alla">
        <div className={s.narrow}>
          <h2 id="specialister" className={s.h2}>Våra specialiteter</h2>
          <ul className={s.cards} style={{ marginBottom: 40 }}>
            <li><Link href="/tandvard"><strong>Tandvårdskliniker</strong><span>Avbokningar, nya patienter och akuta samtal, dygnet runt.</span></Link></li>
            <li><Link href="/bemanning"><strong>Bemanningsföretag</strong><span>Beställningar, kandidater och frånvaro när rekryterarna är ute.</span></Link></li>
          </ul>
          <h2 id="alla" className={s.h2}>Alla branscher</h2>
          <ul className={s.cards}>
            {sorted.map(i => (
              <li key={i.slug}>
                <Link href={OWN_PAGE[i.slug] ?? `/bransch/${i.slug}`}>
                  <strong>{i.name}</strong>
                  <span>{i.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {CITIES.length > 0 && (
        <section className={s.section} aria-labelledby="stader">
          <div className={s.narrow}>
            <h2 id="stader" className={s.h2}>Städer</h2>
            <ul className={s.cards}>
              {CITIES.map(c => (
                <li key={c.slug}>
                  <Link href={`/stad/${c.slug}`}>
                    <strong>{c.name}</strong>
                    <span>{c.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={`${s.section} ${s.closing}`} aria-labelledby="avslut">
        <div className={s.narrow}>
          <h2 id="avslut" className={s.h2}>Hör själv hur det låter.</h2>
          <p className={s.lead}>Ring numret och prata med Looprs egen receptionist, eller boka 15 minuter med Samuel.</p>
          <CallButtons />
        </div>
      </section>
    </SiteShell>
  )
}
