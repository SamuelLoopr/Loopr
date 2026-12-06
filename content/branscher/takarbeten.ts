import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'takarbeten',
  name: 'Takarbeten',
  title: 'Digital receptionist för takläggare och plåtslagare',
  description:
    'Uppe på taket kan ni inte svara. Loopr tar samtalen åt er takfirma, antecknar läckor och offertförfrågningar och mejlar dem direkt, så att inget blir liggande.',
  h1: 'Digital receptionist för takfirmor – svara även när ni är uppe på taket',
  eyebrow: 'För takläggare och plåtslagare',
  intro: [
    'Du står på ett tak med sele och verktyg. Telefonen i fickan vibrerar, men du klättrar inte ner för att svara. När du kommer ner har kunden med det läckande taket redan ringt någon annan.',
    'Loopr är en digital receptionist som svarar åt er. Den frågar vad som har hänt, var huset ligger och vem som ringer, och skickar ärendet till er på mejl. Läckor och stormskador markeras som brådskande.',
  ],
  situation: {
    heading: 'Därför missar takfirmor samtal',
    paragraphs: [
      'Takarbete är ett av få jobb där det är direkt farligt att svara i telefon. Ni jobbar på höjd, ofta i vind, och båda händerna behövs. Samtal som kommer under dagen blir obesvarade tills ni är nere igen.',
      'De mest bråttom samtalen kommer efter oväder. När det har stormat eller regnat kraftigt ringer många samtidigt om takpannor som blåst bort och vatten som läcker in. Det är också då ni själva har mest att göra.',
      'Resten av året handlar det om större beslut. Ett takbyte är en stor investering, och kunden vill ofta jämföra flera firmor. En förfrågan som inte får svar samma vecka hamnar lätt hos någon annan.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en takfirma',
    intro: 'Exempel på typiska ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Läckor och stormskador', 'Vatten som kommer in eller pannor som har blåst bort. Markeras som brådskande.'],
      ['Takbyte', 'Kunden vill byta tak på villan eller fritidshuset. Receptionisten antecknar vad det gäller och var.'],
      ['Plåtarbeten', 'Hängrännor, stuprör, skorstensbeslag eller fönsterbleck.'],
      ['Takfönster och takavvattning', 'Installation eller reparation. Ärendet antecknas så att ni kan ringa tillbaka.'],
      ['Föreningar och fastighetsägare', 'Inspektioner eller större jobb på flerbostadshus.'],
      ['Befintliga kunder', 'Frågor om ett pågående jobb, garanti eller fakturan.'],
    ],
  },
  howNote: 'Säger kunden att det regnar in eller att något har blåst loss, markeras mejlet som brådskande.',
  example: {
    heading: 'Exempel: en läcka efter en storm',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en takfirma dagen efter ett oväder.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Tak. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, det har blåst bort några takpannor i natt och det droppar in på vinden.'],
      ['receptionist', 'Okej, takpannor som blåst bort och vatten på vinden. Jag antecknar att det är bråttom. Vad heter du, för- och efternamn?'],
      ['kund', 'Peter Exempel.'],
      ['receptionist', 'Peter, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Peter. Jag har antecknat allt, och någon från firman ringer dig så snart de kan. Hejdå.'],
    ],
    mailSummary: 'Brådskande: takpannor har blåst bort i natt, det droppar in på vinden.',
  },
  faq: [
    [
      'Vad händer när många ringer samtidigt efter en storm?',
      'Receptionisten svarar på alla samtal samtidigt, så ingen får upptaget. Ni får varje ärende på mejl, och de brådskande står först.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den lova att vi kommer ut samma dag?',
      'Nej. Den lovar att ni ringer tillbaka, och ni bestämmer själva vad ni kan lova kunden.',
    ],
    [
      'Kan den ta emot förfrågningar om takbyte?',
      'Ja. Den antecknar vad kunden vill göra och var huset ligger, så att ni kan planera ett besök.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['bygg-och-hantverkare', 'maleri', 'fastighetsforvaltning'],
}

export default page
