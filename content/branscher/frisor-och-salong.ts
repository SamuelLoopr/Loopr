import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'frisor-och-salong',
  name: 'Frisör och salong',
  title: 'Digital receptionist för frisörer och salonger',
  description:
    'Saxen i handen och en kund i stolen? Loopr svarar åt er frisörsalong, tar emot bokningsönskemål och ändringar och mejlar dem direkt till er.',
  h1: 'Digital receptionist för frisörer – svara utan att lämna stolen',
  eyebrow: 'För frisörer och salonger',
  intro: [
    'En frisör kan inte lägga ifrån sig saxen mitt i en klippning för att svara i telefon. Kunden i stolen ska ha hela uppmärksamheten. Samtidigt ringer telefonen, och den som ville boka en tid hamnar i röstbrevlådan.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot önskemål om tider, ändringar och avbokningar och skickar dem till er på mejl. Ni ringer tillbaka eller svarar mellan två kunder.',
  ],
  situation: {
    heading: 'Därför missar frisörer samtal',
    paragraphs: [
      'I en salong är alla upptagna med kunder större delen av dagen. Det finns sällan en receptionist, och den som svarar måste avbryta en klippning eller en färgning. Många låter därför telefonen ringa.',
      'Kunderna som ringer är ofta de som inte vill boka på nätet: äldre stamkunder, någon som undrar om en tid går att flytta, eller en kund som ska ha en större behandling och vill prata först.',
      'Avbokningar är också viktiga. En kund som ringer och avbokar en timme innan gör att ni kan fylla luckan. Hamnar samtalet i röstbrevlådan märker ni det kanske först när stolen står tom.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en salong',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Bokningsönskemål', 'Kunden vill ha en tid. Receptionisten antecknar vilken behandling och vilka dagar som passar.'],
      ['Avbokningar', 'Står tydligt i mejlet, så att ni kan fylla luckan.'],
      ['Ombokningar', 'Kunden vill flytta sin tid. Ni ringer tillbaka och föreslår en ny.'],
      ['Frågor om behandlingar', 'Färg, slingor, permanent eller bryn. Receptionisten antecknar frågan.'],
      ['Önskemål om frisör', 'Kunden vill gå till en viss person. Det står i mejlet.'],
      ['Leverantörer', 'Antecknas kort, så att de inte tar tid från kunderna.'],
    ],
  },
  howNote: 'En avbokning står först i mejlet, så att ni snabbt kan erbjuda tiden till någon annan.',
  example: {
    heading: 'Exempel: en kund vill boka färg',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en salong en lördag förmiddag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Hår. Jag är salongens digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag vill boka klippning och färg nästa vecka, gärna en eftermiddag.'],
      ['receptionist', 'Okej, klippning och färg nästa vecka, helst en eftermiddag. Vad heter du, för- och efternamn?'],
      ['kund', 'Anna Exempel.'],
      ['receptionist', 'Anna, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Anna. Någon från salongen hör av sig och bokar en tid. Ha en fin helg, hejdå.'],
    ],
    mailSummary: 'Bokningsönskemål: klippning och färg nästa vecka, helst eftermiddag.',
  },
  faq: [
    [
      'Kan receptionisten boka in tiden direkt i vårt bokningssystem?',
      'Nej. Den tar emot önskemålet, och ni bokar tiden själva. Kunden får veta att ni hör av er.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den svara på vad en behandling kostar?',
      'Nej. Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara.',
    ],
    [
      'Vi har redan bokning på nätet. Behövs det här ändå?',
      'Många kunder ringer hellre, särskilt för ombokningar och frågor. Receptionisten tar de samtal som annars hade blivit obesvarade.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['skonhet-och-hudvard', 'kiropraktor-och-fysioterapi', 'tandlakare'],
}

export default page
