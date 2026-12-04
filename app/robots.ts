import type { MetadataRoute } from 'next'
import { SITE_URL } from './components/site/config'

// robots.txt: allt publikt får indexeras, API-routes inte. Pekar på sitemap.xml.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
