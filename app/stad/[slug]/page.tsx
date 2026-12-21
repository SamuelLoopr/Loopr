import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import s from '../../components/site/site.module.css'
import { SiteShell, CallButtons } from '../../components/site/SiteShell'
import { FaqSection, LinkList } from '../../components/site/SeoParts'
import { CASE, SITE_URL } from '../../components/site/config'
import { CITIES, cityBySlug, existingIndustries, INDUSTRIES, OWN_PAGE } from '@/content'

// Mall för stadssidorna. Innehållet ligger i content/stader/<slug>.ts.

export const dynamicParams = false

export function generateStaticParams() {
  return CITIES.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = cityBySlug((await params).slug)
  if (!page) return {}
  const url = `/stad/${page.slug}`
  return {
    metadataBase: new URL(SITE_URL),
    title: `${page.title} | Loopr`,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: 'Loopr',
      locale: 'sv_SE',
      type: 'website',
      images: [{ url: '/og-looprvoice.png', width: 1200, height: 630, alt: 'Loopr Voice – varje samtal blir besvarat' }],
    },
  }
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = cityBySlug((await params).slug)
  if (!page) notFound()

  const featured = existingIndustries(page.industries)
  // Övriga branscher som finns, så att stadssidan länkar till alla.
  const others = INDUSTRIES.filter(i => !page.industries.includes(i.slug))

  return (
    <SiteShell>
      <div className={s.wrap}>
        <p className={s.breadcrumb}>
          <Link href="/">Loopr</Link> / {page.name}
        </p>
      </div>

      <section className={s.hero} aria-labelledby="sidrubrik">
        <div className={s.narrow}>
          <p className={s.eyebrow}>{page.eyebrow}</p>
          <h1 id="sidrubrik" className={s.heroTitle} style={{ fontSize: 'clamp(34px, 7vw, 54px)' }}>{page.h1}</h1>
          {page.intro.map((p, i) => (
            <p key={i} className={s.lead} style={{ marginTop: i ? 16 : 0 }}>{p}</p>
          ))}
          <CallButtons />
        </div>
      </section>

      <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="lokalt">
        <div className={`${s.narrow} ${s.prose}`}>
          <h2 id="lokalt" className={s.h2}>{page.local.heading}</h2>
          {page.local.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      {page.showCase && (
        <section className={s.section} aria-labelledby="kundcase">
          <div className={`${s.wrap} ${s.case}`}>
            <div>
              <p className={s.eyebrow}>Kundcase</p>
              <h2 id="kundcase" className={s.h2}>Ett serviceföretag i Göteborg</h2>
              <p className={s.lead}>Siffrorna kommer direkt från samtalen.</p>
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
            </dl>
          </div>
        </section>
      )}

      <section className={`${s.section} ${page.showCase ? s.sectionAlt : ''}`} aria-labelledby="branscher">
        <div className={s.narrow}>
          <p className={s.eyebrow}>Branscher</p>
          <h2 id="branscher" className={s.h2}>Så fungerar det i er bransch</h2>
          <ul className={s.cards}>
            {featured.map(i => (
              <li key={i.slug}>
                <Link href={OWN_PAGE[i.slug] ?? `/bransch/${i.slug}`}>
                  <strong>{i.name}</strong>
                  <span>{i.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <LinkList
            id="fler-branscher"
            heading="Fler branscher"
            links={[...others.map(i => ({ href: OWN_PAGE[i.slug] ?? `/bransch/${i.slug}`, label: i.name })), { href: '/branscher', label: 'Alla branscher' }]}
          />
        </div>
      </section>

      <FaqSection faq={page.faq} />

      <section className={`${s.section} ${s.closing}`} aria-labelledby="avslut">
        <div className={s.narrow}>
          <h2 id="avslut" className={s.h2}>Hör själv hur det låter.</h2>
          <p className={s.lead}>Ring numret och prata med Looprs egen receptionist, eller boka 15 minuter med Samuel.</p>
          <CallButtons />
          <LinkList id="vidare" heading="Läs mer" links={[{ href: '/', label: 'Till startsidan' }]} />
        </div>
      </section>
    </SiteShell>
  )
}
