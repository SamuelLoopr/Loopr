'use client'

import Link from 'next/link'
import BrandLogo from '@/app/components/BrandLogo'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { OPERATOR_THEME } from '@/lib/operator-theme'
import SignOutButton from './SignOutButton'

interface NavItem {
  label: string
  href: string
  icon: string
}

interface NavGroup {
  heading?: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    items: [{ label: 'Dashboard', href: '/dashboard', icon: '◈' }],
  },
  {
    heading: 'SÄLJPIPELINE',
    items: [
      { label: 'Lead Finder', href: '/lead-finder', icon: '🔍' },
      { label: 'Master Demo', href: '/master-demo', icon: '🖥' },
      { label: 'Bygg BOS', href: '/bos', icon: '🧩' },
      { label: 'CRM', href: '/crm', icon: '📋' },
      { label: 'Klienter', href: '/clients', icon: '🏢' },
      { label: 'Cold Call', href: '/cold-call', icon: '📞' },
      { label: 'Bokade Möten', href: '/booked-meetings', icon: '📅' },
    ],
  },
  {
    heading: 'AI & AUTOMATION',
    items: [
      { label: 'AI Agenter', href: '/ai-agents', icon: '🤖' },
      { label: 'One Click BOS', href: '/speed-to-lead', icon: '⚡' },
    ],
  },
  {
    heading: 'AFFÄR',
    items: [
      { label: 'Aktiva klienter', href: '/aktiva-klienter', icon: '💰' },
      { label: 'Nummer', href: '/nummer', icon: '📞' },
      { label: 'Förslag', href: '/proposals', icon: '📄' },
      { label: 'Skicka Betalningar', href: '/skicka-betalningar', icon: '💳' },
      { label: 'Köp Minuter', href: '/kop-minuter', icon: '⏱' },
    ],
  },
  {
    heading: 'LÄRANDE',
    items: [
      { label: 'Utbildning', href: '/utbildning', icon: '🎓' },
      { label: 'Community', href: '/community', icon: '👥' },
      { label: 'Marknadsför', href: '/marknadsfor', icon: '📣' },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Stäng mobilmenyn när man navigerar.
  useEffect(() => { setOpen(false) }, [pathname])

  const linkStyle = (active: boolean) => ({
    color: active ? 'var(--cream)' : 'var(--slate)',
    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
  })

  const nav = (
    <>
      <nav className="flex-1 space-y-5" aria-label="Huvudmeny">
        {navGroups.map((group, gi) => (
          <div key={gi}>
            {group.heading && (
              <p className="text-[12px] font-medium px-3 mb-1" style={{ color: 'var(--slate)' }}>
                {group.heading}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + '/')
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className="block px-3 py-2 rounded-md text-sm"
                      style={linkStyle(active)}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-6 pt-4" style={{ borderTop: '1px solid var(--line)' }}>
        <Link href="/profile" className="block px-3 py-2 rounded-md text-sm" style={linkStyle(pathname === '/profile')}>
          Profil
        </Link>
        <div className="mt-1">
          <SignOutButton />
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Mobil: smal rad överst med logga och menyknapp. */}
      <header
        className="md:hidden flex items-center justify-between px-4 h-14 shrink-0"
        style={{ backgroundColor: 'var(--ink)', borderBottom: '1px solid var(--line)' }}
      >
        <Link href="/dashboard" aria-label="Till dashboarden"><BrandLogo tone={OPERATOR_THEME} height={24} /></Link>
        <button
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobilmeny"
          className="px-3 py-1.5 rounded-md text-sm"
          style={{ color: 'var(--cream)', border: '1px solid var(--line)' }}
        >
          {open ? 'Stäng' : 'Meny'}
        </button>
      </header>
      {open && (
        <div
          id="mobilmeny"
          className="md:hidden fixed inset-x-0 top-14 bottom-0 z-50 overflow-y-auto px-3 py-4 flex flex-col"
          style={{ backgroundColor: 'var(--ink)' }}
        >
          {nav}
        </div>
      )}

      {/* Dator: fast meny till vänster. */}
      <aside
        className="hidden md:flex flex-col h-full w-60 shrink-0 py-6 px-3 overflow-y-auto"
        style={{ backgroundColor: 'var(--ink)', borderRight: '1px solid var(--line)' }}
      >
        <Link href="/dashboard" aria-label="Till dashboarden" className="px-3 mb-8 block">
          <BrandLogo tone={OPERATOR_THEME} height={28} />
        </Link>
        {nav}
      </aside>
    </>
  )
}
