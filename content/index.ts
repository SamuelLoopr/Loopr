// Register för SEO-sidorna. En ny bransch eller stad: lägg till filen i
// content/branscher eller content/stader och en rad här. Mallarna, /branscher
// och sitemap.xml läser härifrån.
import type { CityPage, IndustryPage } from './types'
import vvs from './branscher/vvs'
import bemanning from './branscher/bemanning'
import goteborg from './stader/goteborg'

export const INDUSTRIES: IndustryPage[] = [vvs, bemanning]
export const CITIES: CityPage[] = [goteborg]

export const industryBySlug = (slug: string) => INDUSTRIES.find(p => p.slug === slug)
export const cityBySlug = (slug: string) => CITIES.find(p => p.slug === slug)

/** Bara sidor som finns, så att en länk aldrig pekar på en 404. */
export const existingIndustries = (slugs: string[]) =>
  slugs.map(industryBySlug).filter((p): p is IndustryPage => Boolean(p))
