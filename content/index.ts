// Register för SEO-sidorna. En ny bransch eller stad: lägg till filen i
// content/branscher eller content/stader och en rad här. Mallarna, /branscher
// och sitemap.xml läser härifrån.
import type { CityPage, IndustryPage } from './types'
import vvs from './branscher/vvs'
import bemanning from './branscher/bemanning'
import elektriker from './branscher/elektriker'
import lassmed from './branscher/lassmed'
import byggOchHantverkare from './branscher/bygg-och-hantverkare'
import maleri from './branscher/maleri'
import takarbeten from './branscher/takarbeten'
import stadOchFlytt from './branscher/stad-och-flytt'
import hemtjanst from './branscher/hemtjanst-och-hushallsnara-tjanster'
import tradgard from './branscher/tradgard'
import bilverkstad from './branscher/bilverkstad'
import dacktjanst from './branscher/dacktjanst'
import frisor from './branscher/frisor-och-salong'
import skonhet from './branscher/skonhet-och-hudvard'
import tandlakare from './branscher/tandlakare'
import kiropraktor from './branscher/kiropraktor-och-fysioterapi'
import veterinar from './branscher/veterinar'
import redovisning from './branscher/redovisningsbyra'
import advokat from './branscher/advokat-och-juridik'
import maklare from './branscher/maklare'
import fastighet from './branscher/fastighetsforvaltning'
import itSupport from './branscher/it-support'
import skadedjur from './branscher/skadedjur'
import begravning from './branscher/begravningsbyra'
import goteborg from './stader/goteborg'
import stockholm from './stader/stockholm'
import malmo from './stader/malmo'
import uppsala from './stader/uppsala'
import vasteras from './stader/vasteras'
import orebro from './stader/orebro'
import linkoping from './stader/linkoping'
import umea from './stader/umea'

export const INDUSTRIES: IndustryPage[] = [
  vvs,
  bemanning,
  elektriker,
  lassmed,
  byggOchHantverkare,
  maleri,
  takarbeten,
  stadOchFlytt,
  hemtjanst,
  tradgard,
  bilverkstad,
  dacktjanst,
  frisor,
  skonhet,
  tandlakare,
  kiropraktor,
  veterinar,
  redovisning,
  advokat,
  maklare,
  fastighet,
  itSupport,
  skadedjur,
  begravning,
]
export const CITIES: CityPage[] = [goteborg, stockholm, malmo, uppsala, vasteras, orebro, linkoping, umea]

export const industryBySlug = (slug: string) => INDUSTRIES.find(p => p.slug === slug)
export const cityBySlug = (slug: string) => CITIES.find(p => p.slug === slug)

/** Bara sidor som finns, så att en länk aldrig pekar på en 404. */
export const existingIndustries = (slugs: string[]) =>
  slugs.map(industryBySlug).filter((p): p is IndustryPage => Boolean(p))

/** Branscher som har en egen sida i stället för /bransch/[slug] (301 i next.config.js). */
export const OWN_PAGE: Record<string, string> = { tandlakare: '/tandvard', bemanning: '/bemanning' }
