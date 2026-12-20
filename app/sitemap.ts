import type { MetadataRoute } from 'next'
import { SITE_URL } from './components/site/config'
import { CITIES, INDUSTRIES, OWN_PAGE } from '@/content'

// sitemap.xml. Bara publika sidor som ska indexeras: /integritetspolicy och
// /sakerhet är utkast (noindex) och BOS ligger bakom inloggning.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`
  return [
    { url: url('/'), changeFrequency: 'monthly', priority: 1 },
    { url: url('/tandvard'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/bemanning'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/branscher'), changeFrequency: 'monthly', priority: 0.8 },
    // tandlakare och bemanning har egna sidor (301 i next.config.js).
    ...INDUSTRIES.filter(p => !OWN_PAGE[p.slug]).map(p => ({ url: url(`/bransch/${p.slug}`), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...CITIES.map(p => ({ url: url(`/stad/${p.slug}`), changeFrequency: 'monthly' as const, priority: 0.6 })),
  ]
}
