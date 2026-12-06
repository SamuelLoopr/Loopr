import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'advokat-och-juridik',
  name: 'Advokat och juridik',
  title: 'Digital receptionist för advokatbyråer och juristfirmor',
  description:
    'I rätten, i möte eller mitt i ett avtal? Loopr svarar åt er advokatbyrå, tar emot ärendet och mejlar det direkt till er, så att ingen klient blir utan svar.',
  h1: 'Digital receptionist för advokatbyråer – nya klienter når er även när ni är upptagna',
  eyebrow: 'För advokatbyråer och juristfirmor',
  intro: [
    'En advokat eller jurist sitter i förhandlingar, i rätten eller i klientmöten stora delar av dagen. Telefonen kan inte besvaras, och samtalen hamnar i röstbrevlådan. För den som har ett juridiskt problem känns det som att ingen lyssnar.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot ärendet, antecknar vem som ringer och vad det gäller, och skickar det till er på mejl. Den ger inga juridiska råd och lovar att en jurist ringer tillbaka.',
  ],
  situation: {
    heading: 'Därför missar juristfirmor samtal',
    paragraphs: [
      'Mindre byråer har sällan en egen reception. Juristerna svarar själva, och när de är i rätten eller i ett möte blir samtalen obesvarade. Röstbrevlådan fylls med korta meddelanden som är svåra att tolka.',
      'De som ringer har ofta ett akut problem: en uppsägning, en tvist med en hantverkare, ett arv eller en separation. De vill prata med någon snart och ringer flera byråer tills någon svarar.',
      'Samtidigt ringer motparter, domstolar och befintliga klienter. Det är viktigt att alla får rätt bemötande och att ärendena når rätt jurist.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en advokatbyrå',
    intro: 'Exempel på vanliga ärenden. Receptionisten tar emot ärendet, och ni bedömer det.',
    items: [
      ['Nya klienter', 'Någon behöver juridisk hjälp. Receptionisten antecknar kort vilket område det gäller, till exempel arbetsrätt eller familjerätt.'],
      ['Befintliga klienter', 'Receptionisten antecknar frågan och vilken jurist klienten har.'],
      ['Domstolar och myndigheter', 'Antecknas med namn, ärende och nummer.'],
      ['Motparter och ombud', 'Antecknas, så att rätt jurist kan ringa upp.'],
      ['Tider och möten', 'Någon vill boka eller flytta ett möte.'],
      ['Om det är bråttom', 'Säger den som ringer att det finns en frist, markeras ärendet som brådskande.'],
    ],
  },
  howNote: 'Receptionisten ger inga juridiska råd och lovar inte att byrån tar ärendet.',
  example: {
    heading: 'Exempel: en uppsägning',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en advokatbyrå en torsdag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Advokatbyrå. Jag är byråns digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag har blivit uppsagd och tror att det inte gått rätt till.'],
      ['receptionist', 'Okej, en uppsägning som du vill ha hjälp att bedöma. Vad heter du, för- och efternamn?'],
      ['kund', 'Fredrik Exempel.'],
      ['receptionist', 'Fredrik, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Fredrik. En jurist från byrån ringer dig och går igenom det. Hejdå.'],
    ],
    mailSummary: 'Ny klient: arbetsrätt, uppsägning som klienten vill ha bedömd.',
  },
  faq: [
    [
      'Kan receptionisten ge juridiska råd?',
      'Nej. Den ger inga råd och tar inte ställning till ärendet. Den antecknar vad det gäller och lovar att en jurist ringer tillbaka.',
    ],
    [
      'Hur hanteras sekretessen?',
      'Samtalet skrivs ner och sammanfattningen skickas till er. Receptionisten frågar bara efter namn, nummer och vad det gäller, inga detaljer utöver det.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den göra en jävskontroll?',
      'Nej. Den antecknar namnen som nämns, och ni gör kontrollen själva innan ni tar ärendet.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['redovisningsbyra', 'maklare', 'begravningsbyra'],
}

export default page
