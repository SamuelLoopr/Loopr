import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'maklare',
  name: 'Mäklare',
  title: 'Digital receptionist för fastighetsmäklare',
  description:
    'Mitt i en visning när en säljare ringer? Loopr svarar åt er mäklarbyrå, tar emot värderingsförfrågningar och frågor om objekt och mejlar dem direkt.',
  h1: 'Digital receptionist för mäklare – missa inga säljare under visningen',
  eyebrow: 'För fastighetsmäklare och mäklarbyråer',
  intro: [
    'En mäklare är på visning, på kontraktsskrivning eller i bilen mellan två objekt. Under en visning går det inte att svara, och just då ringer någon som funderar på att sälja sitt hus.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot förfrågningar om värdering, frågor om objekt och budgivning och skickar dem till er på mejl. Ni ringer tillbaka när visningen är slut.',
  ],
  situation: {
    heading: 'Därför missar mäklare samtal',
    paragraphs: [
      'Mäklare jobbar mycket utanför kontoret, ofta på kvällar och helger. Visningar, besiktningar och tillträden gör att telefonen ofta ringer när det inte går att svara.',
      'De viktigaste samtalen är från säljare. Någon som funderar på att sälja ringer ofta flera mäklare för en värdering, och den som svarar eller hör av sig först har ett stort försprång.',
      'Spekulanter ringer också, med frågor om ett objekt eller för att anmäla sig till en visning. De samtalen kommer ofta i klump när en annons har publicerats.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en mäklarbyrå',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Värderingar', 'Någon funderar på att sälja. Receptionisten antecknar vilken typ av bostad och var.'],
      ['Frågor om objekt', 'Spekulanten frågar om ett objekt. Receptionisten antecknar vilket, och ni ringer tillbaka.'],
      ['Visningar', 'Någon vill anmäla sig eller få en egen visning.'],
      ['Budgivning', 'En budgivare vill prata med mäklaren. Receptionisten tar inte emot bud, utan antecknar att personen vill bli uppringd.'],
      ['Köpare och säljare i pågående affärer', 'Frågor om tillträde, handlingar eller besiktning.'],
      ['Banker och besiktningsmän', 'Antecknas med namn och vad det gäller.'],
    ],
  },
  howNote: 'En värderingsförfrågan står överst i mejlet, eftersom den ofta är början på ett uppdrag.',
  example: {
    heading: 'Exempel: en säljare vill ha en värdering',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en mäklare en söndag under visning.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Mäkleri. Jag är byråns digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, vi funderar på att sälja vårt radhus och vill ha en värdering.'],
      ['receptionist', 'Okej, en värdering av ert radhus. Det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Helena Exempel.'],
      ['receptionist', 'Helena, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Helena. En mäklare ringer dig och bokar ett besök. Ha en fin dag, hejdå.'],
    ],
    mailSummary: 'Värdering: radhus, säljaren funderar på att sälja. Vill bli uppringd.',
  },
  faq: [
    [
      'Kan receptionisten ta emot bud?',
      'Nej. Den tar inte emot bud och lämnar inga besked om budgivningen. Den antecknar att personen vill prata med mäklaren.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den svara på vad en bostad är värd?',
      'Nej. Den hittar aldrig på värden eller priser. Den antecknar förfrågan, så att mäklaren kan ringa tillbaka.',
    ],
    [
      'Kan mejlet gå till rätt mäklare?',
      'Mejlet kan gå till flera personer, och om den som ringer nämner en mäklare eller ett objekt står det i mejlet.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['fastighetsforvaltning', 'advokat-och-juridik', 'stad-och-flytt'],
}

export default page
