import type { CityPage } from '../types'

const page: CityPage = {
  slug: 'malmo',
  name: 'Malmö',
  title: 'Digital receptionist i Malmö',
  description:
    'Loopr är en digital receptionist för små företag i Malmö och Skåne. Den svarar när ni inte hinner, tar ärendet och mejlar det direkt till er.',
  h1: 'Digital receptionist i Malmö – för företag som har fullt upp',
  eyebrow: 'Malmö',
  intro: [
    'Malmö är en stad med många små företag: hantverkare, salonger, kliniker och byråer där alla jobbar med kunderna och ingen sitter i telefon. När det ringer mitt i ett jobb får samtalet vänta, och kunden väntar sällan.',
    'Loopr är en digital receptionist som svarar åt er. Den tar reda på vem som ringer och vad det gäller, och ni får ärendet på mejl direkt.',
  ],
  local: {
    heading: 'När malmöföretag missar samtal',
    paragraphs: [
      'För ett företag i Malmö kan kunderna finnas i hela sydvästra Skåne. Ett jobb i Västra hamnen på förmiddagen, ett i Lomma eller Staffanstorp efter lunch och ett i Lund på eftermiddagen. Det är mycket tid i bilen, på Yttre ringvägen eller E6:an, och svårt att ta samtal under tiden.',
      'Staden växer, och det byggs och renoveras i Hyllie, på Limhamn och i de äldre kvarteren kring Möllevången. Det ger många förfrågningar till hantverkare, målare och städfirmor. Den som svarar först får ofta jobbet.',
      'Malmö har också många små kontor, kliniker och salonger där personalen har kunder framför sig hela dagen. En frisör vid Davidshall eller en fysioterapeut i centrum kan inte avbryta en behandling för att svara.',
      'Många företag i Malmö har även kunder som pendlar över Öresund och ringer på udda tider, tidigt på morgonen eller sent på kvällen. Receptionisten svarar dygnet runt, och ni ser ärendena när ni öppnar mejlen.',
      'På sommaren märks det också. Många småföretag i Malmö har semester eller går på halvfart i juli, men kunderna ringer ändå. Med en receptionist som tar emot ärendena missar ni inget, och kan ringa upp när ni är på plats igen.',
      'Loopr förstår skånska ortnamn och adresser och svarar på svenska. Ni behåller ert 040-nummer och kopplar bara vidare de samtal ni inte hinner ta, till exempel när ingen svarar eller efter stängning.',
    ],
  },
  industries: ['bygg-och-hantverkare', 'maleri', 'frisor-och-salong', 'kiropraktor-och-fysioterapi', 'stad-och-flytt', 'bilverkstad'],
  faq: [
    [
      'Finns Loopr i Malmö?',
      'Loopr drivs från Göteborg men fungerar för företag i hela Sverige. Allt sköts på distans, så det spelar ingen roll var i Skåne ni finns.',
    ],
    [
      'Fungerar det med ett 040-nummer?',
      'Ja. Ni behåller ert nummer och kopplar vidare de samtal ni inte hinner ta, till exempel när ingen svarar eller efter stängning.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Förstår den skånska?',
      'Den är byggd för svenska och förstår olika dialekter. Namn och adresser upprepar den för kunden, så att det blir rätt i mejlet.',
    ],
    [
      'Hur kommer vi igång?',
      'Vi pratar i 15 minuter om hur ni vill att samtalen ska tas emot. Sedan bygger vi er receptionist, ni provar den, och den är igång inom en vecka.',
    ],
  ],
}

export default page
