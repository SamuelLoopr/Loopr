import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'bygg-och-hantverkare',
  name: 'Bygg och hantverkare',
  title: 'Digital receptionist för byggfirmor och hantverkare',
  description:
    'Missar ni offertförfrågningar när ni står på bygget? Loopr svarar åt er byggfirma, tar reda på vad kunden vill göra och mejlar ärendet direkt till er.',
  h1: 'Digital receptionist för byggfirmor och hantverkare – svara medan ni bygger',
  eyebrow: 'För byggfirmor och hantverkare',
  intro: [
    'På ett bygge är det spikpistoler, sågar och dammsugare som låter, inte telefonen. När du väl ser att någon har ringt har kunden redan pratat med en annan snickare som svarade.',
    'Loopr är en digital receptionist som svarar åt er när ni inte kan. Den frågar vad kunden vill göra, var och vem som ringer, och skickar ärendet till er på mejl. På lunchen har ni en lista med kunder att ringa tillbaka.',
  ],
  situation: {
    heading: 'Därför missar byggfirmor samtal',
    paragraphs: [
      'I en liten byggfirma är det ofta ägaren som både jobbar på plats och sköter telefonen. Det betyder att telefonen ringer när du står på en ställning, bär gips eller har hörselskydd på dig. Ingen hinner svara, och få lämnar meddelanden.',
      'Många som ringer är privatpersoner som planerar en renovering. De ringer ofta flera firmor samma dag och väljer den som hör av sig först. En missad förfrågan om en tillbyggnad eller ett nytt kök kan vara månader av arbete.',
      'Samtidigt ringer kunder i pågående projekt med frågor, ändringar och besked om leveranser. Med en receptionist som tar alla ärenden kan ni ta dem i rätt ordning i stället för att jaga missade samtal på kvällen.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en byggfirma',
    intro: 'Exempel på vanliga ärenden. Receptionisten tar namn och vad det gäller, och ni sköter resten.',
    items: [
      ['Offertförfrågningar', 'Kök, badrum, altan, tillbyggnad eller fönsterbyte. Receptionisten antecknar vad kunden vill göra och var.'],
      ['Mindre jobb', 'Laga ett trappsteg, sätta upp hyllor eller byta en dörr. Bra att få, enkla att planera in.'],
      ['Pågående projekt', 'En kund vill ändra något, undrar när ni kommer eller har en fråga om en leverans.'],
      ['Skador', 'Fuktskador, stormskador eller något som gått sönder och behöver åtgärdas snabbt. Markeras som brådskande.'],
      ['Föreningar och företag', 'Bostadsrättsföreningar och fastighetsägare som behöver hjälp i flera lägenheter.'],
      ['Underentreprenörer och leverantörer', 'Antecknas kort, så att ni ser vem som har ringt.'],
    ],
  },
  howNote: 'En ny offertförfrågan står överst i mejlet med kundens egna ord om vad hon vill göra.',
  example: {
    heading: 'Exempel: en förfrågan om ett nytt badrum',
    context: 'Påhittat samtal. Så här kan det låta när en privatperson ringer en byggfirma mitt på dagen.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Bygg. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, vi vill göra om badrummet och undrar om ni kan ge en offert.'],
      ['receptionist', 'Okej, en offert på ett nytt badrum, det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Maria Exempel.'],
      ['receptionist', 'Maria, stämmer det?'],
      ['kund', 'Ja. Vi bor i en villa, om det spelar roll.'],
      ['receptionist', 'Tack, det antecknar jag. Någon från firman ringer dig och går igenom det. Ha en fin dag, hejdå.'],
    ],
    mailSummary: 'Offertförfrågan: renovering av badrum i villa. Vill bli uppringd.',
  },
  faq: [
    [
      'Kan receptionisten ge en uppskattning av vad jobbet kostar?',
      'Nej. Den hittar aldrig på priser eller tider. Den antecknar vad kunden vill göra, så att ni kan räkna på det och ringa tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Vi är tre snickare med varsin mobil. Fungerar det?',
      'Ja. Varje mobil kan koppla vidare samtal som inte besvaras. Alla ärenden hamnar i samma översikt, och ni ser vem som har ringt upp.',
    ],
    [
      'Kan den skilja på nya kunder och pågående projekt?',
      'Ja, den frågar vad det gäller, och i mejlet ser ni om det är en ny förfrågan eller en fråga om ett pågående jobb.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['maleri', 'takarbeten', 'vvs'],
}

export default page
