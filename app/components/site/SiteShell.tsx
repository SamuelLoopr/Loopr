import Link from 'next/link'
import BrandLogo from '@/app/components/BrandLogo'
import { Fraunces } from 'next/font/google'
import s from './site.module.css'
import { CONTACT, BOOKING_HREF, SALES_PHONE_DISPLAY, SALES_PHONE_TEL } from './config'

// Self-hosted at build time by next/font; no request to Google at runtime.
const display = Fraunces({
  subsets: ['latin'],
  weight: ['500'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.page} ${display.variable}`}>
      <a href="#innehall" className={s.skip}>Hoppa till innehållet</a>
      <header className={s.header}>
        <div className={`${s.wrap} ${s.headerInner}`}>
          <Link href="/" aria-label="Loopr, till startsidan">
            <BrandLogo height={30} />
          </Link>
          <a className={s.headerLink} href={`tel:${SALES_PHONE_TEL}`}>
            Ring {SALES_PHONE_DISPLAY}
          </a>
        </div>
      </header>
      <main id="innehall">{children}</main>
      <SiteFooter />
    </div>
  )
}

export function CallButtons() {
  return (
    <div className={s.actions}>
      <a className={`${s.btn} ${s.btnPrimary}`} href={`tel:${SALES_PHONE_TEL}`}>
        Ring och testa: {SALES_PHONE_DISPLAY}
      </a>
      <a className={`${s.btn} ${s.btnSecondary}`} href={BOOKING_HREF}>
        Boka 15 minuter
      </a>
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={`${s.wrap} ${s.footerGrid}`}>
        <div>
          <BrandLogo height={28} className={s.footerLogo} />
          <p><strong style={{ color: 'var(--ink)' }}>{CONTACT.company}</strong></p>
          <p>{CONTACT.person} · {CONTACT.place}</p>
          <p>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> ·{' '}
            <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
          </p>
        </div>
        <nav aria-label="Sidfot">
          <Link href="/integritetspolicy">Integritetspolicy</Link>
          <Link href="/sakerhet">Säkerhet</Link>
        </nav>
      </div>
    </footer>
  )
}
