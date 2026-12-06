import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'skadedjur',
  name: 'Skadedjur',
  title: 'Digital receptionist för skadedjursföretag',
  description:
    'Råttor på vinden eller vägglöss i sängen – kunderna vill ha hjälp nu. Loopr svarar åt ert skadedjursföretag, tar emot ärendet och mejlar det direkt.',
  h1: 'Digital receptionist för skadedjursföretag – svara när kunden har bråttom',
  eyebrow: 'För skadedjursbekämpare',
  intro: [
    'Den som ringer om skadedjur är ofta stressad. Det prasslar i väggarna, det finns spår av möss i skafferiet eller ett getingbo vid entrén. De vill ha hjälp snabbt, och om ingen svarar ringer de nästa firma.',
    'Loopr är en digital receptionist som svarar åt er. Den frågar vad kunden har sett, var och vem som ringer, och skickar ärendet till er på mejl. Ni ser direkt vilka ärenden som är mest bråttom.',
  ],
  situation: {
    heading: 'Därför missar skadedjursföretag samtal',
    paragraphs: [
      'Skadedjursbekämpare är ute på uppdrag större delen av dagen. Ni kryper på vindar, i källare och krypgrunder, ofta med skyddsutrustning på. Det går inte att svara i telefon.',
      'Efterfrågan följer årstiderna. På sensommaren är det getingar, på hösten söker sig möss och råttor inomhus. Under toppar ringer många samtidigt och vill ha hjälp samma vecka.',
      'Vissa samtal är känsliga. Vägglöss och kackerlackor är något många skäms över, och de vill prata med någon som tar dem på allvar. Ett obesvarat samtal gör att de söker vidare.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt ett skadedjursföretag',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Möss och råttor', 'Kunden har sett spår eller hört ljud. Receptionisten antecknar var i huset och sedan när.'],
      ['Getingar', 'Ett bo vid entrén eller på altanen. Markeras som brådskande om någon är allergisk.'],
      ['Vägglöss och insekter', 'Receptionisten tar emot ärendet sakligt och antecknar vad kunden har sett.'],
      ['Restauranger och företag', 'Verksamheter som behöver hjälp snabbt eller vill ha ett avtal.'],
      ['Fastighetsägare och föreningar', 'Problem i flera lägenheter eller i gemensamma utrymmen.'],
      ['Befintliga kunder', 'Frågor om ett återbesök eller fakturan.'],
    ],
  },
  howNote: 'Nämner kunden att någon är allergisk mot getingstick, markeras mejlet som brådskande.',
  example: {
    heading: 'Exempel: möss i köket',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer ett skadedjursföretag en oktoberkväll.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Skadedjur. Jag är företagets digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, vi har hittat musspillning i köksskåpen och hör något i väggen på kvällarna.'],
      ['receptionist', 'Okej, musspillning i köksskåpen och ljud i väggen. Det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Maja Exempel.'],
      ['receptionist', 'Maja, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Maja. Någon från företaget ringer dig och bokar ett besök. Hejdå.'],
    ],
    mailSummary: 'Förfrågan: möss i köket, spillning i skåpen och ljud i väggen på kvällarna.',
  },
  faq: [
    [
      'Kan receptionisten ge råd om hur man blir av med skadedjur?',
      'Nej. Den ger inga råd och hittar aldrig på svar. Den antecknar vad kunden har sett, så att ni kan ringa tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den lova att någon kommer samma dag?',
      'Nej. Den lovar att ni ringer tillbaka, och ni bestämmer själva vad ni kan lova kunden.',
    ],
    [
      'Kan den svara på vad det kostar?',
      'Nej. Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara när ni ringer upp.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['fastighetsforvaltning', 'stad-och-flytt', 'tradgard'],
}

export default page
