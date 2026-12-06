import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'redovisningsbyra',
  name: 'Redovisningsbyrå',
  title: 'Digital receptionist för redovisningsbyråer',
  description:
    'Bokslut, deklarationer och möten – och telefonen ringer. Loopr svarar åt er redovisningsbyrå, tar emot ärendet och mejlar det direkt till rätt konsult.',
  h1: 'Digital receptionist för redovisningsbyråer – arbeta ostört, missa inga kunder',
  eyebrow: 'För redovisnings- och lönebyråer',
  intro: [
    'Arbetet på en redovisningsbyrå kräver koncentration. Ett bokslut eller en avstämning blir inte bättre av att telefonen avbryter var tionde minut. Samtidigt vill kunderna nå er, och nya kunder ringer när de behöver hjälp.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot ärendet, antecknar vem som ringer och vad det gäller, och skickar det till er på mejl. Ni ringer tillbaka när det passar arbetet.',
  ],
  situation: {
    heading: 'Därför missar redovisningsbyråer samtal',
    paragraphs: [
      'Många byråer är små, med några konsulter som alla har egna kunder. Ingen har som uppgift att sitta i telefon, och den som svarar avbryts mitt i ett arbete som kräver fokus.',
      'Belastningen är ojämn. Kring momsdeklarationer, löner och bokslut ringer kunderna med frågor samtidigt som ni har mest att göra. Det är då samtalen oftast blir obesvarade.',
      'Nya kunder ringer ofta när de startar ett företag eller är missnöjda med sin nuvarande byrå. De vill ha någon att prata med, och den byrå som hör av sig först har ett försprång.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en redovisningsbyrå',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Nya kunder', 'Någon vill ha hjälp med bokföring, lön eller bokslut. Receptionisten antecknar vad företaget gör och vad de behöver.'],
      ['Frågor från befintliga kunder', 'Receptionisten antecknar frågan och vem kunden vill prata med.'],
      ['Underlag och påminnelser', 'Kunden meddelar att underlag är skickat eller ber om mer tid.'],
      ['Lönefrågor', 'En anställd eller arbetsgivare har en fråga om lönen. Ni ringer tillbaka.'],
      ['Myndigheter och banker', 'Antecknas med namn och vad det gäller.'],
      ['Säljare', 'Antecknas kort, så att de inte tar tid från kunderna.'],
    ],
  },
  howNote: 'Säger kunden vilken konsult hon brukar prata med, står det i mejlet.',
  example: {
    heading: 'Exempel: ett nystartat företag',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en redovisningsbyrå en tisdag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Redovisning. Jag är byråns digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag har precis startat ett aktiebolag och behöver hjälp med bokföringen.'],
      ['receptionist', 'Okej, ett nystartat aktiebolag som behöver hjälp med bokföringen. Vad heter du, för- och efternamn?'],
      ['kund', 'David Exempel.'],
      ['receptionist', 'David, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack David. Någon från byrån ringer dig och berättar mer. Ha en fin dag, hejdå.'],
    ],
    mailSummary: 'Ny kund: nystartat aktiebolag behöver hjälp med bokföringen.',
  },
  faq: [
    [
      'Kan receptionisten svara på frågor om skatt eller bokföring?',
      'Nej. Den ger inga råd och hittar aldrig på svar. Den antecknar frågan, så att rätt konsult kan ringa tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Frågar den efter personnummer eller kontouppgifter?',
      'Nej. Den frågar efter namn, företag och vad det gäller. Känsliga uppgifter tar ni när ni pratar med kunden.',
    ],
    [
      'Kan den skicka ärendet till rätt konsult?',
      'Mejlet kan gå till flera personer, och om kunden säger vem hon brukar prata med står det i mejlet.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['advokat-och-juridik', 'it-support', 'fastighetsforvaltning'],
}

export default page
