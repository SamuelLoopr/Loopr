import Link from 'next/link'
import s from './site.module.css'
import type { QA } from '@/content/types'

// Delar som bransch- och stadssidorna har gemensamt.

export function FaqSection({ faq, id = 'fragor' }: { faq: readonly QA[]; id?: string }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return (
    <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby={id}>
      <div className={s.narrow}>
        <p className={s.eyebrow}>Vanliga frågor</p>
        <h2 id={id} className={s.h2}>Bra att veta</h2>
        <div className={s.faq}>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </section>
  )
}

export function LinkList({ heading, links, id }: { heading: string; links: { href: string; label: string }[]; id: string }) {
  if (links.length === 0) return null
  return (
    <nav aria-labelledby={id} className={s.linkList}>
      <h2 id={id} className={s.linkListTitle}>{heading}</h2>
      <ul>
        {links.map(l => (
          <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
        ))}
      </ul>
    </nav>
  )
}
