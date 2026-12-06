import type { CityPage } from '../types'

const page: CityPage = {
  slug: 'orebro',
  name: 'Örebro',
  title: 'Digital receptionist i Örebro',
  description:
    'Loopr är en digital receptionist för små företag i Örebro. Den svarar när ni är på väg till nästa kund eller i möte, tar ärendet och mejlar det direkt.',
  h1: 'Digital receptionist i Örebro – svar till kunderna mitt i Sverige',
  eyebrow: 'Örebro',
  intro: [
    'Örebro ligger mitt i Sverige, och många företag här har kunder i flera län. Hantverkare, servicefirmor och konsulter är ute på vägarna en stor del av dagen, och telefonen ringer ofta när det inte passar.',
    'Loopr är en digital receptionist som svarar åt er. Den tar reda på vem som ringer och vad det gäller, och ni får ärendet på mejl direkt.',
  ],
  local: {
    heading: 'När örebroföretag missar samtal',
    paragraphs: [
      'Med E18 och E20 som korsar varandra vid Örebro har många företag kunder åt alla håll: Karlskoga och Lindesberg, Hallsberg och Kumla, ibland ända till Västerås eller Karlstad. Det är många timmar i bilen, och samtal som kommer under körningen blir ofta obesvarade.',
      'Örebro är också en stad för logistik och lager, och runt de stora anläggningarna finns många mindre företag inom service, städ och underhåll. Där jobbar alla ute, och ingen sitter på kontoret och svarar.',
      'Bostadsbyggandet har tagit fart i områden som Ladugårdsängen och Södra Ladugårdsängen, och i villaområdena runt staden renoveras det. Byggfirmor, elektriker och målare får många förfrågningar, och kunderna väljer ofta den som hör av sig först.',
      'Universitetet och sjukhuset gör att många flyttar till och från staden. Det ger arbete åt flyttfirmor, städfirmor och fastighetsförvaltare, och samtalen kommer ofta i klump kring månadsskiften.',
      'På kontor, kliniker och salonger i centrum är det kunderna på plats som går först. En frisör vid Järntorget eller en redovisningsbyrå nära Svartån har sällan någon som bara svarar i telefon.',
      'Loopr förstår lokala platsnamn och adresser och svarar på svenska. Ni behåller ert 019-nummer och kopplar bara vidare de samtal ni inte hinner ta, till exempel när ingen svarar eller efter stängning.',
    ],
  },
  industries: ['bygg-och-hantverkare', 'stad-och-flytt', 'fastighetsforvaltning', 'elektriker', 'redovisningsbyra', 'frisor-och-salong'],
  faq: [
    [
      'Finns Loopr i Örebro?',
      'Loopr drivs från Göteborg men fungerar för företag i hela Sverige. Allt sköts på distans, så det spelar ingen roll var i Örebro län ni finns.',
    ],
    [
      'Fungerar det med ett 019-nummer?',
      'Ja. Ni behåller ert nummer och kopplar vidare de samtal ni inte hinner ta, till exempel när ingen svarar eller efter stängning.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan vi få mejlen i mobilen när vi är ute och kör?',
      'Ja. Mejlet kommer direkt efter samtalet, och ni läser det när ni har stannat.',
    ],
    [
      'Hur kommer vi igång?',
      'Vi pratar i 15 minuter om hur ni vill att samtalen ska tas emot. Sedan bygger vi er receptionist, ni provar den, och den är igång inom en vecka.',
    ],
  ],
}

export default page
