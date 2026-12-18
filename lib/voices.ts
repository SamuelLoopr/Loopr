// Svenska röster från ElevenLabs röstbibliotek som provats för demot och
// säljlinjen. Proverna (samma mening för alla) ligger i private/rostprov och
// spelas upp på den interna sidan /rostval.
//
// DEMO_VOICE_ID är rösten demot på webbplatsen använder. Byt den här när en
// röst är vald; säljlinjens agent ändras separat och bara efter godkännande.

export interface VoiceOption {
  id: string
  name: string
  note: string
}

export const VOICE_SAMPLE_TEXT =
  'Hej och välkommen till Exempelkontoret, du pratar med den digitala receptionisten. Vad gäller ditt ärende? … Tack, då har jag antecknat att du vill boka ett besök. Någon från kontoret ringer upp dig i eftermiddag.'

export const VOICE_OPTIONS: VoiceOption[] = [
  { id: '4xkUqaR9MYOJHoaC1Nak', name: 'Sanna – rak och naturlig', note: 'Kvinna, Stockholm. Byggd för samtal. Mest använda svenska rösten i biblioteket.' },
  { id: 'kPdGSxhZAqy4bmPAf9iJ', name: 'Evelina – lugn och tydlig', note: 'Kvinna, Stockholm. Byggd för samtal, professionell ton.' },
  { id: 'QLfvbukvQvrPOx9HXQ3x', name: 'Louise – varm och vänlig', note: 'Kvinna, Stockholm. Byggd för samtal.' },
  { id: 'ycdKCM2Fj0Us7dTwCGoM', name: 'Lisa – kundtjänst', note: 'Kvinna. Byggd för kundtjänstsamtal.' },
  { id: 'oJEeOXECH9V31Oci9WHK', name: 'Peter – naturlig (man)', note: 'Man, skånsk. Byggd för samtal. Med som manligt alternativ.' },
  { id: 'tPrL2xYfkQnwJhHMMdRM', name: 'Saga – nuvarande demoröst', note: 'Kvinna. Den röst demot på /om-loopr använder i dag. Med som jämförelse.' },
]

/** Rösten demot använder: Niklas – Neutral, samma som säljlinjen sedan 18 dec. */
export const DEMO_VOICE_ID = 'GQpJntYFtxTvvviYnfFj'
