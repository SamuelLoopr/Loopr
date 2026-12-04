import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'tandlakare',
  name: 'Tandläkare',
  title: 'Digital receptionist för tandläkare och tandvårdskliniker',
  description:
    'Telefontiden räcker inte och receptionen har patienter vid disken. Loopr svarar åt er tandvårdsklinik, tar emot ärendet och mejlar det direkt till er.',
  h1: 'Digital receptionist för tandläkare – svar till patienterna även utanför telefontiden',
  eyebrow: 'För tandläkare och tandvårdskliniker',
  intro: [
    'På en tandvårdsklinik ringer telefonen hela dagen. Patienter vill boka, omboka eller har ont. Samtidigt står receptionen med patienter vid disken, och tandläkarna och tandsköterskorna är upptagna i behandlingsrummen.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot ärendet, antecknar vem som ringer och vad det gäller, och skickar det till er på mejl. I alla frågor om tänder och behandling lovar den att personalen ringer tillbaka.',
  ],
  situation: {
    heading: 'Därför missar tandvårdskliniker samtal',
    paragraphs: [
      'Många kliniker har en kort telefontid på morgonen. Den räcker sällan, och patienterna får upptaget eller ringer vid fel tid. Resten av dagen är receptionen upptagen med patienter på plats.',
      'De som ringer har ofta ont och vill ha en akuttid. Andra vill flytta en tid, fråga om en räkning eller anmäla sig som ny patient. Alla vill de få svar, och de flesta lämnar inget meddelande.',
      'Avbokningar är särskilt viktiga. En patient som avbokar samma morgon ger er en chans att fylla tiden, men bara om beskedet når fram i tid.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en tandvårdsklinik',
    intro: 'Exempel på vanliga ärenden. Receptionisten tar emot ärendet, och er personal sköter resten.',
    items: [
      ['Tandvärk', 'Patienten beskriver kort vad som har hänt. Ärendet markeras som brådskande, och personalen ringer tillbaka.'],
      ['Av- och ombokningar', 'Står tydligt i mejlet, så att ni kan fylla luckan.'],
      ['Nya patienter', 'Någon vill bli patient hos er. Receptionisten antecknar namn och nummer.'],
      ['Frågor om behandling', 'Receptionisten svarar inte på dem. Den antecknar frågan och lovar att personalen ringer tillbaka.'],
      ['Räkningar och betalning', 'Patienten har en fråga om en faktura. Ni ringer tillbaka.'],
      ['Leverantörer och labb', 'Antecknas kort, så att ni ser vem som har ringt.'],
    ],
  },
  howNote: 'Receptionisten frågar inte efter personnummer och läser eller skriver inget i journalen.',
  example: {
    heading: 'Exempel: en patient har tandvärk',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en tandvårdsklinik en måndag morgon.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Tandvård. Jag är klinikens digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag har haft ont i en tand sedan i helgen och vill komma in så fort som möjligt.'],
      ['receptionist', 'Okej, ont i en tand sedan helgen. Jag antecknar att det är bråttom. Vad heter du, för- och efternamn?'],
      ['kund', 'Mikael Exempel.'],
      ['receptionist', 'Mikael, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Mikael. Någon från kliniken ringer dig så snart de kan. Hejdå.'],
    ],
    mailSummary: 'Brådskande: tandvärk sedan helgen, vill ha en tid snarast.',
  },
  faq: [
    [
      'Kan receptionisten ge råd om tandvärk eller behandling?',
      'Nej. Den tar emot ärendet och lovar att personalen ringer tillbaka i alla medicinska frågor. Den ger inga råd.',
    ],
    [
      'Frågar den efter personnummer eller läser i journalen?',
      'Nej. Den frågar efter namn och vad det gäller. Den har ingen tillgång till journaler och frågar inte efter personnummer.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den boka in patienten i vårt journalsystem?',
      'Nej. Den tar emot önskemålet, och er personal bokar tiden.',
    ],
    [
      'Vad händer om det är akut?',
      'Ärendet markeras som brådskande. Låter det allvarligt ber receptionisten patienten ringa 112 eller 1177.',
    ],
  ],
  related: ['kiropraktor-och-fysioterapi', 'veterinar', 'frisor-och-salong'],
}

export default page
