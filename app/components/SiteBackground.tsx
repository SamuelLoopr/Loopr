'use client'

import { usePathname } from 'next/navigation'
import ColorBends from './ColorBends'

// The animated WebGL background belongs to the agency pages and BOS. The new
// public site (start page, integritetspolicy, sakerhet) is a light, quiet page
// and skips it, which also keeps it fast on phones. Every other route renders
// exactly what the root layout rendered before.
const QUIET_PATHS = new Set(['/', '/integritetspolicy', '/sakerhet', '/branscher'])
// Bransch- och stadssidorna (content/) använder samma ljusa mall.
const QUIET_PREFIXES = ['/bransch/', '/stad/']

export default function SiteBackground() {
  const pathname = usePathname()
  if (QUIET_PATHS.has(pathname) || QUIET_PREFIXES.some(p => pathname.startsWith(p))) return null
  return (
    <ColorBends
      color="#A855F7"
      speed={0.2}
      frequency={1.0}
      noise={0.15}
      bandWidth={0.14}
      rotation={90}
      fadeTop={0.75}
      iterations={1}
      intensity={1.3}
    />
  )
}
