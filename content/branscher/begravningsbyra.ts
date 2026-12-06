import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'begravningsbyra',
  name: 'Begravningsbyrå',
  title: 'Digital receptionist för begravningsbyråer',
  description:
    'När någon har gått bort ska de anhöriga få ett lugnt bemötande, även när ni är i ett samtal. Loopr svarar åt er begravningsbyrå och mejlar ärendet direkt.',
  h1: 'Digital receptionist för begravningsbyråer – ett lugnt svar när det behövs',
  eyebrow: 'För begravningsbyråer',
  intro: [
    'Den som ringer en begravningsbyrå har ofta precis förlorat någon. Det är ett svårt samtal att ringa, och att mötas av en röstbrevlåda gör det ännu svårare. Samtidigt sitter ni i samtal med andra anhöriga, eller är ute på en begravning.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot samtalet lugnt, antecknar vem som ringer och vad det gäller, och skickar det till er på mejl. Den lovar att någon från byrån ringer tillbaka.',
  ],
  situation: {
    heading: 'Därför missar begravningsbyråer samtal',
    paragraphs: [
      'På en begravningsbyrå är personalen ofta upptagen med anhöriga. Ett planeringssamtal tar tid och ska inte avbrytas av telefonen. Under ceremonier och visningar går det inte heller att svara.',
      'Anhöriga ringer när det passar dem, ibland sent på kvällen eller tidigt på morgonen. De vill veta att någon har hört dem och att de kommer att få hjälp.',
      'Samtidigt ringer kyrkor, krematorier, blomsterhandlare och andra som ni samarbetar med. Alla samtal ska tas emot på ett värdigt sätt och nå rätt person.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en begravningsbyrå',
    intro: 'Exempel på vanliga ärenden. Receptionisten är kort och lugn, och ni tar resten.',
    items: [
      ['Ett dödsfall', 'Anhöriga som vill ha hjälp. Receptionisten antecknar namn, nummer och vem som har gått bort, och lovar att någon ringer tillbaka.'],
      ['Planering av en begravning', 'Anhöriga som vill boka ett möte.'],
      ['Frågor om en pågående planering', 'Receptionisten antecknar frågan och vem den anhöriga har pratat med.'],
      ['Kyrkor och samarbetspartner', 'Antecknas med namn och vad det gäller.'],
      ['Minnesannonser och blommor', 'Frågor som ni svarar på när ni ringer tillbaka.'],
      ['Förplanering', 'Någon vill planera sin egen begravning i förväg.'],
    ],
  },
  howNote: 'Receptionisten är kort och lugn, ställer bara de frågor som behövs och lovar att ni ringer tillbaka.',
  example: {
    heading: 'Exempel: en anhörig ringer',
    context: 'Påhittat samtal. Så här kan det låta när en anhörig ringer en begravningsbyrå en söndag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Begravningsbyrå. Jag är byråns digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, min mamma gick bort i natt och vi behöver hjälp.'],
      ['receptionist', 'Jag beklagar sorgen. Jag antecknar det, så att någon från byrån kan ringa dig. Vad heter du, för- och efternamn?'],
      ['kund', 'Eva Exempel.'],
      ['receptionist', 'Eva, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Eva. Någon från byrån ringer dig så snart de kan. Hejdå.'],
    ],
    mailSummary: 'Dödsfall: Eva Exempels mamma gick bort i natt. Vill ha hjälp med begravningen.',
  },
  faq: [
    [
      'Låter receptionisten för opersonlig för vår bransch?',
      'Ni bestämmer hur den ska låta och vad den ska säga. Den är kort och lugn, ställer bara de frågor som behövs och lovar att ni ringer tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den svara på frågor om kostnader?',
      'Nej. Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara när ni ringer upp.',
    ],
    [
      'Svarar den på kvällar och helger?',
      'Ja, den svarar dygnet runt. Ni väljer själva vilka samtal som ska kopplas till den.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['advokat-och-juridik', 'redovisningsbyra', 'hemtjanst-och-hushallsnara-tjanster'],
}

export default page
