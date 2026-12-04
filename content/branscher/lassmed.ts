import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'lassmed',
  name: 'Låssmed',
  title: 'Digital receptionist för låssmeder',
  description:
    'Utelåst klockan elva på kvällen? Loopr svarar åt er låssmedsfirma, tar reda på var kunden står och vad som hänt, och mejlar ärendet direkt till er.',
  h1: 'Digital receptionist för låssmeder – svara även när du är mitt i en öppning',
  eyebrow: 'För låssmeder och låsfirmor',
  intro: [
    'Den som ringer en låssmed står ofta utanför sin egen dörr. Hon har bråttom, är kanske stressad, och om ingen svarar ringer hon nästa nummer i sökresultatet. Samtidigt är du själv mitt i en dörröppning eller ett cylinderbyte och kan inte ta samtalet.',
    'Loopr är en digital receptionist som svarar åt er. Den tar namnet, var kunden befinner sig och vad som har hänt, och skickar ärendet till er på mejl. Ni ser direkt vilka samtal som inte kan vänta.',
  ],
  situation: {
    heading: 'Därför missar låssmeder samtal',
    paragraphs: [
      'En låsfirma har ofta få personer som både är ute på jobb och svarar i telefon. När du sitter på knä framför en ytterdörr med verktyg i båda händerna går det inte att svara, och mellan två jobb sitter du i bilen.',
      'Många samtal kommer på kvällar och helger, när folk kommer hem och upptäcker att nyckeln är borta, eller efter ett inbrott. Det är just de samtalen som är mest bråttom, och den som ringer väntar inte på att få svar nästa dag.',
      'Men alla samtal är inte akuta. Bostadsrättsföreningar som vill byta lås i hela huset, företag som behöver ett passersystem och privatpersoner som vill ha en säkerhetsdörr ringer också. Ett missat sådant samtal kan vara ett större jobb än en utelåsning.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en låsfirma',
    intro: 'Exempel på typiska ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Utelåsning', 'Kunden står utanför dörren. Receptionisten frågar var, markerar ärendet som brådskande och ni får mejlet direkt.'],
      ['Efter inbrott', 'Trasig dörr eller lås som behöver bytas. Receptionisten antecknar vad som har hänt. Vid pågående brott ber den kunden ringa 112.'],
      ['Byte av lås och cylinder', 'Efter en flytt, en tappad nyckel eller en separation. Ni ringer tillbaka och bokar tid.'],
      ['Föreningar och företag', 'Låsbyte i ett helt hus, nya nycklar eller passersystem. Ärendet antecknas så att ni kan räkna på det.'],
      ['Säkerhetsdörrar och kassaskåp', 'Förfrågningar som ofta behöver ett hembesök. Receptionisten tar vad kunden vill ha.'],
      ['Befintliga kunder', 'Frågor om ett jobb ni har gjort, extranycklar eller fakturan.'],
    ],
  },
  howNote: 'En utelåsning markeras som brådskande, med var kunden står om hon har sagt det.',
  example: {
    heading: 'Exempel: utelåst sent på kvällen',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en låsfirma en fredagskväll.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Lås. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Jag har låst mig ute, nyckeln sitter kvar på insidan.'],
      ['receptionist', 'Okej, du är utelåst. Jag antecknar att det är bråttom. Var står du någonstans?'],
      ['kund', 'Exempelgatan 4, i Exempelstad.'],
      ['receptionist', 'Tack. Vad heter du, för- och efternamn?'],
      ['kund', 'Sara Exempel.'],
      ['receptionist', 'Sara, stämmer det? Bra. Jag har antecknat allt, och någon från firman ringer dig så snart de kan. Hejdå.'],
    ],
    mailSummary: 'Brådskande: utelåst, nyckeln sitter kvar på insidan. Står på Exempelgatan 4.',
  },
  faq: [
    [
      'Kan receptionisten lova att någon kommer inom en viss tid?',
      'Nej, inte om ni inte har bestämt det. Den lovar att ni ringer tillbaka, och ni bestämmer själva vad ni kan lova kunden.',
    ],
    [
      'Svarar den på nätter och helger?',
      'Ja, den svarar dygnet runt. Ni väljer själva vilka samtal som ska kopplas till den, till exempel bara efter arbetstid.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Vad säger den om kunden frågar vad det kostar?',
      'Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara när ni ringer upp.',
    ],
    [
      'Hur får vi veta var kunden står?',
      'Receptionisten frågar efter adressen när det är en utelåsning, och den står i mejlet tillsammans med namn och nummer.',
    ],
  ],
  related: ['fastighetsforvaltning', 'bygg-och-hantverkare', 'elektriker'],
}

export default page
