import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'bemanning',
  name: 'Bemanning',
  title: 'Digital receptionist för bemanningsföretag',
  description:
    'Sjukanmälningar klockan sex, kunder som behöver folk i morgon och kandidater som vill jobba. Loopr svarar åt ert bemanningsföretag och mejlar varje ärende.',
  h1: 'Digital receptionist för bemanningsföretag – svara på varje samtal',
  eyebrow: 'För bemanningsföretag',
  intro: [
    'I ett bemanningsföretag ringer det från tre håll samtidigt: kunder som behöver folk, personal som inte kan komma och nya som vill börja jobba. Alla samtal är viktiga, men ingen kan svara på alla.',
    'Loopr är en digital receptionist som svarar när ni sitter i möte, är ute hos en kund eller inte har öppnat än. Den tar reda på vem som ringer och vad det gäller, och ni får ärendet på mejl direkt.',
  ],
  situation: {
    heading: 'Därför missar bemanningsföretag samtal',
    paragraphs: [
      'De mest bråttom samtalen kommer ofta innan kontoret öppnar. Någon som skulle börja ett pass klockan sju vaknar sjuk och ringer. Om ingen svarar får ni veta det först när kunden hör av sig och undrar var personen är.',
      'Under dagen är de som bemannar ofta ute hos kunder, på intervjuer eller i telefon med någon annan. Samtidigt ringer en kund som behöver två personer i morgon. Den som inte får svar ringer ofta nästa bemanningsföretag.',
      'Till det kommer alla som vill jobba hos er. Det är bra samtal att få, men de tar tid. Med en receptionist som tar namn och vad det gäller kan ni ringa tillbaka när det passar er.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt ett bemanningsföretag',
    intro: 'Det här är typiska ärenden. Ni bestämmer hur receptionisten ska ta emot varje sort.',
    items: [
      ['Sjukanmälan och frånvaro', 'Personal som inte kan komma till ett pass. Receptionisten frågar efter namnet och vilket uppdrag det gäller, och markerar ärendet som brådskande.'],
      ['Kunder som behöver personal', 'Någon behöver folk i morgon eller nästa vecka. Ni får ärendet direkt och kan ringa tillbaka innan kunden ringer någon annan.'],
      ['Ändringar i uppdrag', 'En kund vill flytta, förlänga eller avboka. Ärendet antecknas kort, så att ni kan ta det vidare.'],
      ['Nya som vill jobba', 'Receptionisten tar namnet och vad personen vill jobba med. Ni ringer upp när ni har tid.'],
      ['Frågor om tidrapport och lön', 'Antecknas, så att rätt person kan svara.'],
      ['Säljare och leverantörer', 'Antecknas kort och tar ingen tid från kunder och personal.'],
    ],
  },
  howNote:
    'En sjukanmälan före kontorstid markeras som brådskande, så att den som öppnar ser den först.',
  example: {
    heading: 'Exempel: en sjukanmälan klockan sex',
    context: 'Påhittat samtal. Så här kan det låta när någon i personalen ringer innan kontoret har öppnat.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempelbemanning. Jag är kontorets digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag är sjuk och kan inte komma till passet i dag.'],
      ['receptionist', 'Okej, jag antecknar att det är bråttom. Vad heter du, och vilket uppdrag gäller det?'],
      ['kund', 'Johan Exempel, lagret i Exempelstad.'],
      ['receptionist', 'Johan, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Johan. Jag har antecknat allt, och kontoret hör av sig. Krya på dig, hejdå.'],
    ],
    mailSummary:
      'Brådskande: sjukanmälan. Kan inte komma till dagens pass på lagret i Exempelstad.',
  },
  faq: [
    [
      'Kan receptionisten hitta en ersättare åt oss?',
      'Nej. Den tar emot sjukanmälan, markerar den som brådskande och ni får mejlet direkt. Att hitta en ersättare gör ni, men ni vet om det tidigare.',
    ],
    [
      'Svarar den innan vi har öppnat?',
      'Ja. Den svarar dygnet runt, så samtal klockan sex på morgonen eller sent på kvällen blir också besvarade.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den skilja på kunder, personal och nya som vill jobba?',
      'Ja, den frågar vad det gäller och anpassar frågorna efter det. I mejlet ser ni vad samtalet handlade om, och brådskande ärenden syns först.',
    ],
    [
      'Kan den lova en kund att vi har folk?',
      'Nej. Den lovar aldrig något som ni inte har bestämt. Den antecknar vad kunden behöver och säger att ni ringer tillbaka.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar vidare de samtal ni inte hinner ta, till exempel före och efter kontorstid.',
    ],
  ],
  related: ['hemtjanst-och-hushallsnara-tjanster', 'stad-och-flytt', 'redovisningsbyra'],
}

export default page
