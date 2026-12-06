import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'stad-och-flytt',
  name: 'Städ och flytt',
  title: 'Digital receptionist för städ- och flyttfirmor',
  description:
    'Flyttstädning, hemstäd eller flytthjälp? Loopr svarar åt er städ- eller flyttfirma när alla är ute på uppdrag, tar förfrågan och mejlar den direkt till er.',
  h1: 'Digital receptionist för städ- och flyttfirmor – svara medan teamen jobbar',
  eyebrow: 'För städfirmor och flyttfirmor',
  intro: [
    'När teamen är ute och städar eller bär möbler finns det sällan någon kvar som kan svara i telefon. Samtidigt är det just då kunderna ringer för att boka flyttstädning till nästa månad eller fråga om ni har en ledig lastbil på lördag.',
    'Loopr är en digital receptionist som svarar åt er. Den frågar vad kunden behöver hjälp med, när och var, och skickar förfrågan till er på mejl. Ni ringer tillbaka och bokar när ni har tid.',
  ],
  situation: {
    heading: 'Därför missar städ- och flyttfirmor samtal',
    paragraphs: [
      'I en städ- eller flyttfirma är nästan alla ute på uppdrag under dagen. Den som har telefonen bär en soffa i en trappa eller skurar ett badrum. Kontoret, om det finns ett, är ofta tomt.',
      'Efterfrågan är dessutom ojämn. Kring månadsskiften och på sommaren vill många flytta samtidigt, och då ringer kunder flera firmor och bokar den första som svarar. En missad förfrågan om en flytt med flyttstädning kan vara en hel dags jobb.',
      'Till det kommer återkommande kunder: hemstädning varannan vecka, kontor som vill ändra en tid, en nyckel som ska lämnas. De samtalen är små var för sig, men missas de blir kunderna missnöjda.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en städ- eller flyttfirma',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Flyttstädning', 'Kunden vill boka städning efter en flytt. Receptionisten antecknar datum, adress och ungefär hur stor bostaden är.'],
      ['Flytthjälp', 'Förfrågan om flytt, med datum och från vilken ort till vilken.'],
      ['Hemstädning', 'Nya kunder som vill ha återkommande städning, eller befintliga som vill ändra en tid.'],
      ['Kontor och lokaler', 'Företag som vill ha regelbunden städning eller en storstädning.'],
      ['Fönsterputs och storstäd', 'Engångsjobb, ofta inför en helg eller högtid.'],
      ['Klagomål och frågor', 'Något blev inte som kunden tänkt sig. Receptionisten antecknar vad hon säger, så att ni kan ringa upp.'],
    ],
  },
  howNote: 'Säger kunden ett datum för flytten eller städningen, står det tydligt i mejlet.',
  example: {
    heading: 'Exempel: flyttstädning i slutet av månaden',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en städfirma en onsdag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Städ. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag vill boka flyttstädning den sista i månaden. Det är en trea.'],
      ['receptionist', 'Okej, flyttstädning av en trea den sista i månaden. Det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Lisa Exempel.'],
      ['receptionist', 'Lisa, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Lisa. Någon från firman ringer dig och bokar in det. Ha en fin dag, hejdå.'],
    ],
    mailSummary: 'Bokningsförfrågan: flyttstädning av trea den sista i månaden.',
  },
  faq: [
    [
      'Kan receptionisten boka in städningen direkt?',
      'Nej. Den antecknar vad kunden vill och när, och ni bekräftar tiden när ni ringer tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den svara på vad flyttstädning kostar?',
      'Nej. Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara när ni ringer upp.',
    ],
    [
      'Vad händer när många ringer kring månadsskiftet?',
      'Receptionisten tar flera samtal samtidigt, så ingen får upptaget. Varje förfrågan kommer som ett eget mejl.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['hemtjanst-och-hushallsnara-tjanster', 'maleri', 'fastighetsforvaltning'],
}

export default page
