// Typer för SEO-sidorna under /bransch och /stad.
//
// Regler för innehållet (gäller varje fil i content/):
// - "digital receptionist", aldrig "AI-receptionist", utom högst en gång per
//   sida i en FAQ-fråga.
// - Inga kundnamn. Kundcaset heter "ett serviceföretag i Göteborg" och får
//   bara använda siffrorna i app/components/site/config.ts (CASE).
// - Ingen påhittad statistik, inga recensioner, citat, betyg eller priser.
// - Lova bara det produkten gör: svarar, tar namn och ärende, markerar
//   brådskande, mejlar en sammanfattning, visar allt i översikten. Den kopplar
//   INTE vidare på begäran och bokar inte i några system. Reservnumret används
//   bara om tekniken krånglar.

export type QA = readonly [question: string, answer: string]

/** En rad i exempelsamtalet. 'kund' eller 'receptionist'. */
export type Line = readonly ['kund' | 'receptionist', string]

export interface IndustryPage {
  slug: string
  /** Kort namn i listor och länkar, t.ex. "VVS". */
  name: string
  /** <title>, utan " | Loopr" (läggs till i mallen). */
  title: string
  description: string
  h1: string
  eyebrow: string
  intro: string[]
  situation: { heading: string; paragraphs: string[] }
  calls: { heading: string; intro?: string; items: readonly (readonly [string, string])[] }
  /** En branschspecifik mening som läggs in i "Så fungerar det". */
  howNote: string
  example: { heading: string; context: string; lines: readonly Line[]; mailSummary: string }
  faq: readonly QA[]
  related: string[]
}

export interface CityPage {
  slug: string
  name: string
  title: string
  description: string
  h1: string
  eyebrow: string
  intro: string[]
  local: { heading: string; paragraphs: string[] }
  /** Branscher som lyfts fram på sidan (slugs). */
  industries: string[]
  /** Visa kundcaset? Bara där det är sant lokalt (Göteborg). */
  showCase?: boolean
  faq: readonly QA[]
}
