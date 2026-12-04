import type { CityPage } from '../types'

const page: CityPage = {
  slug: 'goteborg',
  name: 'Göteborg',
  title: 'Digital receptionist i Göteborg',
  description:
    'Loopr är en digital receptionist från Göteborg. Den svarar när ert företag inte hinner, tar ärendet och mejlar det direkt. Ring och hör hur den låter.',
  h1: 'Digital receptionist i Göteborg – för små företag som missar samtal',
  eyebrow: 'Göteborg',
  intro: [
    'Loopr startade i Göteborg, efter samtal med små företag här. Hos nästan alla fanns samma problem: telefonen ringer när ingen hinner svara.',
    'Loopr är en digital receptionist som svarar åt er. Den tar reda på vem som ringer och vad det gäller, och ni får ärendet på mejl direkt.',
  ],
  local: {
    heading: 'När göteborgsföretag missar samtal',
    paragraphs: [
      'Ett företag med kunder från Torslanda till Angered och Mölndal lägger mycket tid i bilen. Det är svårt att ta ett nytt samtal mitt i trafiken på Tingstadstunneln eller när man bär in verktyg hos en kund i Majorna.',
      'På mindre kontor är det samma sak med möten och kunder på plats. När den som brukar svara är upptagen hamnar samtalet i röstbrevlådan, och de flesta ringer hellre någon annan än lämnar ett meddelande.',
      'Loopr svarar på svenska och förstår vad kunden vill, även när det gäller lokala platser och adresser. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  },
  industries: ['vvs', 'elektriker', 'bygg-och-hantverkare', 'stad-och-flytt', 'bemanning', 'hemtjanst-och-hushallsnara-tjanster'],
  showCase: true,
  faq: [
    [
      'Finns Loopr i Göteborg?',
      'Ja. Loopr drivs av Samuel Hallson från Torslanda i Göteborg. Receptionisten fungerar för företag i hela Sverige, men vi började här.',
    ],
    [
      'Fungerar det med ett vanligt 031-nummer?',
      'Ja. Ni behåller ert nummer och kopplar vidare de samtal ni inte hinner ta, till exempel när ingen svarar eller efter stängning.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Hur kommer vi igång?',
      'Vi pratar i 15 minuter om hur ni vill att samtalen ska tas emot. Sedan bygger vi er receptionist, ni provar den, och den är igång inom en vecka.',
    ],
  ],
}

export default page
