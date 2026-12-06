import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'bilverkstad',
  name: 'Bilverkstad',
  title: 'Digital receptionist för bilverkstäder',
  description:
    'Mekanikerna står under en lyft och ingen hinner svara. Loopr tar samtalen åt er bilverkstad, antecknar bil och ärende och mejlar det direkt till er.',
  h1: 'Digital receptionist för bilverkstäder – svara medan ni skruvar',
  eyebrow: 'För bilverkstäder och bilservice',
  intro: [
    'På en verkstad har mekanikerna oljiga händer och bilar på lyften. Den som ska svara i telefon står ofta själv vid en bil, och samtalet får vänta. Kunden som ville boka service ringer nästa verkstad.',
    'Loopr är en digital receptionist som svarar åt er. Den frågar vilken bil det gäller, vad som är fel och vem som ringer, och skickar ärendet till er på mejl. Ni ringer tillbaka och bokar in bilen.',
  ],
  situation: {
    heading: 'Därför missar bilverkstäder samtal',
    paragraphs: [
      'I en mindre verkstad är det ofta samma personer som skruvar och svarar i telefon. När alla är upptagna med bilar ringer telefonen i receptionen utan att någon hinner fram.',
      'Kunderna ringer när de märker ett problem: ett ljud från bromsarna, en varningslampa som tänds, en bil som inte startar. De vill ha en tid snabbt och ringer flera verkstäder tills någon svarar.',
      'Samtidigt ringer kunder vars bil redan står inne. De vill veta när den är klar, eller ge klartecken till ett extra jobb. De samtalen tar tid från arbetet, men missas de blir kunden irriterad.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en bilverkstad',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Service och besiktningsfel', 'Kunden vill boka service eller åtgärda ett fel från besiktningen. Receptionisten antecknar bilmodell och registreringsnummer om kunden har det.'],
      ['Fel och varningslampor', 'Kunden beskriver vad som har hänt. Ni får det med kundens egna ord.'],
      ['Bil som inte startar', 'Markeras som brådskande, med var bilen står.'],
      ['Bilen står inne', 'Kunden undrar när den är klar. Receptionisten antecknar frågan och ni ringer tillbaka.'],
      ['AC, däck och glas', 'Mindre jobb som ofta går att planera in snabbt.'],
      ['Leverantörer och delar', 'Antecknas kort, så att ni ser vem som har ringt.'],
    ],
  },
  howNote: 'Säger kunden bilmodell eller registreringsnummer, står det överst i mejlet.',
  example: {
    heading: 'Exempel: ett ljud från bromsarna',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en verkstad en måndag morgon.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Bilverkstad. Jag är verkstadens digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, det gnisslar från bromsarna när jag bromsar. Det är en kombi från 2015.'],
      ['receptionist', 'Okej, gnisslande bromsar på en kombi från 2015. Det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Jonas Exempel.'],
      ['receptionist', 'Jonas, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Jonas. Någon från verkstaden ringer dig och bokar en tid. Hejdå.'],
    ],
    mailSummary: 'Bokningsförfrågan: gnisslande bromsar på kombi från 2015.',
  },
  faq: [
    [
      'Kan receptionisten säga vad som är fel på bilen?',
      'Nej. Den ställer inga diagnoser och hittar aldrig på svar. Den antecknar vad kunden beskriver, så att ni kan bedöma det.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den boka in bilen i vårt verkstadssystem?',
      'Nej. Den tar emot förfrågan, och ni bokar in bilen själva när ni ringer tillbaka.',
    ],
    [
      'Kan den svara på vad en service kostar?',
      'Nej. Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara när ni ringer upp.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['dacktjanst', 'elektriker', 'vvs'],
}

export default page
