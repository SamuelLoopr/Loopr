import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import s from '../../components/site/site.module.css'
import { SiteShell, CallButtons } from '../../components/site/SiteShell'
import { FaqSection, LinkList } from '../../components/site/SeoParts'
import { SITE_URL } from '../../components/site/config'
import { INDUSTRIES, industryBySlug, existingIndustries, OWN_PAGE } from '@/content'

// Mall för branschsidorna. Innehållet ligger i content/branscher/<slug>.ts.

export const dynamicParams = false

export function generateStaticParams() {
  return INDUSTRIES.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = industryBySlug((await params).slug)
  if (!page) return {}
  const url = `/bransch/${page.slug}`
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

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = industryBySlug((await params).slug)
  if (!page) notFound()

  const related = existingIndustries(page.related)

  return (
    <SiteShell>
      <div className={s.wrap}>
        <p className={s.breadcrumb}>
          <Link href="/">Loopr</Link> / <Link href="/branscher">Branscher</Link> / {page.name}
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

      <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="situation">
        <div className={`${s.narrow} ${s.prose}`}>
          <h2 id="situation" className={s.h2}>{page.situation.heading}</h2>
          {page.situation.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className={s.section} aria-labelledby="arenden">
        <div className={s.narrow}>
          <h2 id="arenden" className={s.h2}>{page.calls.heading}</h2>
          {page.calls.intro && <p className={s.lead}>{page.calls.intro}</p>}
          <ul className={s.callList}>
            {page.calls.items.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="sa-fungerar">
        <div className={s.narrow}>
          <p className={s.eyebrow}>Så fungerar det</p>
          <h2 id="sa-fungerar" className={s.h2}>Från samtal till mejl på en minut</h2>
          <ol className={s.steps}>
            <li className={s.step}>
              <h3>Kunden ringer ert vanliga nummer</h3>
              <p>Ni behåller numret och kopplar vidare de samtal ni inte hinner ta, till exempel när ingen svarar eller efter arbetstid.</p>
            </li>
            <li className={s.step}>
              <h3>Receptionisten svarar</h3>
              <p>Den svarar på svenska, frågar vem som ringer och vad det gäller, och lovar att ni hör av er. Den hittar aldrig på svar.</p>
            </li>
            <li className={s.step}>
              <h3>Ni får en sammanfattning på mejl</h3>
              <p>Med namn, nummer och ärende, och samtalet finns i en översikt. {page.howNote}</p>
            </li>
            <li className={s.step}>
              <h3>Om tekniken krånglar</h3>
              <p>Då kan samtalet kopplas till ett reservnummer som ni väljer, så att kunden aldrig blir stående i en tyst linje.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className={s.section} aria-labelledby="exempel">
        <div className={s.narrow}>
          <p className={s.eyebrow}>Exempelsamtal</p>
          <h2 id="exempel" className={s.h2}>{page.example.heading}</h2>
          <p className={s.lead}>{page.example.context}</p>
          <ol className={s.dialog} aria-label="Påhittat exempelsamtal">
            {page.example.lines.map(([who, text], i) => (
              <li key={i} className={who === 'kund' ? s.dialogKund : s.dialogReceptionist}>
                <span className={s.dialogWho}>{who === 'kund' ? 'Kunden' : 'Receptionisten'}</span>
                {text}
              </li>
            ))}
          </ol>
          <p className={s.exampleMail}>
            <strong>I mejlet till er:</strong> {page.example.mailSummary}
          </p>
          <p className={s.note}>Exemplet är påhittat. Namn och företag finns inte.</p>
        </div>
      </section>

      <FaqSection faq={page.faq} />

      <section className={`${s.section} ${s.closing}`} aria-labelledby="avslut">
        <div className={s.narrow}>
          <h2 id="avslut" className={s.h2}>Hör själv hur det låter.</h2>
          <p className={s.lead}>Ring numret och prata med Looprs egen receptionist, eller boka 15 minuter med Samuel.</p>
          <CallButtons />
          <LinkList
            id="narliggande"
            heading="Närliggande branscher"
            links={[
              ...related.map(r => ({ href: OWN_PAGE[r.slug] ?? `/bransch/${r.slug}`, label: r.name })),
              { href: '/branscher', label: 'Alla branscher' },
              { href: '/', label: 'Till startsidan' },
            ]}
          />
        </div>
      </section>
    </SiteShell>
  )
}
