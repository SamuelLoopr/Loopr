import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'tradgard',
  name: 'Trädgård',
  title: 'Digital receptionist för trädgårdsfirmor',
  description:
    'Gräsklipparen låter, telefonen hörs inte. Loopr svarar åt er trädgårdsfirma, antecknar vad kunden vill ha gjort och mejlar förfrågan direkt till er.',
  h1: 'Digital receptionist för trädgårdsfirmor – svara även under högsäsong',
  eyebrow: 'För trädgårdsfirmor och markarbeten',
  intro: [
    'Med hörselskydd på och en häcksax i händerna hör man inte telefonen. När dagen är slut finns ett par missade samtal, och några av dem har redan hittat en annan firma.',
    'Loopr är en digital receptionist som svarar åt er. Den frågar vad kunden vill ha hjälp med i trädgården och var, och skickar förfrågan på mejl. Ni ringer tillbaka när ni har en lucka.',
  ],
  situation: {
    heading: 'Därför missar trädgårdsfirmor samtal',
    paragraphs: [
      'Trädgårdsarbete är bullrigt och fysiskt. Gräsklippare, lövblåsare och motorsågar gör att telefonen inte hörs, och med jord på handskarna svarar man inte gärna ändå.',
      'Säsongen är kort och intensiv. På våren vill alla ha hjälp med beskärning, plantering och vårstädning samtidigt, och på hösten är det lövkrattning och häckklippning. Kunderna ringer flera firmor och väljer den som hör av sig först.',
      'Vintertid ändras samtalen. Då kan det handla om snöröjning, trädfällning eller planering av en ny trädgård till nästa år. Den som svarar då får ofta kunden för hela säsongen.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en trädgårdsfirma',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Gräsklippning och skötsel', 'Kunder som vill ha återkommande hjälp under säsongen.'],
      ['Beskärning och trädfällning', 'Receptionisten antecknar vad det gäller. Har ett träd fallit på något markeras ärendet som brådskande.'],
      ['Plantering och anläggning', 'Ny gräsmatta, rabatter, stenläggning eller en helt ny trädgård.'],
      ['Häckklippning och lövkrattning', 'Säsongsjobb som ofta kommer i klump.'],
      ['Snöröjning', 'Föreningar och fastighetsägare som behöver hjälp under vintern.'],
      ['Befintliga kunder', 'Frågor om nästa besök, ändrade tider eller fakturan.'],
    ],
  },
  howNote: 'Har ett träd eller en gren fallit på hus, bil eller väg, markeras mejlet som brådskande.',
  example: {
    heading: 'Exempel: beskärning av fruktträd',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en trädgårdsfirma en vårdag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Trädgård. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, vi har fyra äppelträd som behöver beskäras, och så vill vi ha hjälp med häcken.'],
      ['receptionist', 'Okej, beskärning av fyra äppelträd och klippning av häcken. Det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Gunnar Exempel.'],
      ['receptionist', 'Gunnar, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Gunnar. Någon från firman ringer dig och bokar en tid. Ha en fin dag, hejdå.'],
    ],
    mailSummary: 'Förfrågan: beskärning av fyra äppelträd och häckklippning.',
  },
  faq: [
    [
      'Kan receptionisten ge råd om när man ska beskära?',
      'Nej. Den ger inga trädgårdsråd och hittar aldrig på svar. Den antecknar frågan, så att ni kan svara när ni ringer upp.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan vi bara använda den under säsongen?',
      'Ja. Ni bestämmer själva när samtal ska kopplas vidare till receptionisten, och kan stänga av vidarekopplingen när ni vill.',
    ],
    [
      'Kan den lova en tid för besöket?',
      'Nej. Den lovar att ni ringer tillbaka, och ni bokar tiden själva.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['fastighetsforvaltning', 'bygg-och-hantverkare', 'stad-och-flytt'],
}

export default page
