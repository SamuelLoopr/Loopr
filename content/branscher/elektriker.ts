import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'elektriker',
  name: 'Elektriker',
  title: 'Digital receptionist för elektriker',
  description:
    'Uppe på en stege eller inne i ett elskåp när telefonen ringer? Loopr svarar åt er elfirma, tar ärendet och mejlar det direkt, så att ingen kund ringer vidare.',
  h1: 'Digital receptionist för elektriker – ta varje samtal, även mitt i ett jobb',
  eyebrow: 'För elfirmor och elektriker',
  intro: [
    'En elektriker kan inte släppa allt för att svara i telefon. Du står i ett elskåp, drar kabel genom ett bjälklag eller har spänningen bruten hos en kund som vill ha strömmen tillbaka. Telefonen får vänta, och kunden som ringde gör det sällan.',
    'Loopr är en digital receptionist som svarar när ni har händerna fulla. Den frågar vem som ringer och vad det gäller, och skickar ärendet till er på mejl. När ni har en paus vet ni exakt vem ni ska ringa och varför.',
  ],
  situation: {
    heading: 'Därför missar elfirmor samtal',
    paragraphs: [
      'Elarbete kräver koncentration, och det är ofta inte säkert att prata i telefon samtidigt. Många mindre elfirmor har ingen på kontoret, så samtalen går till montörernas mobiler. Där hamnar de i röstbrevlådan eller blir obesvarade tills dagen är slut.',
      'Samtidigt ringer kunderna när de upptäcker problemet. En jordfelsbrytare som löser ut på kvällen, ett uttag som blivit varmt, en laddbox som ska installeras innan bilen levereras. Den som får svar först får ofta jobbet.',
      'Till det kommer allt som inte är bråttom men ändå viktigt: offertförfrågningar, frågor om pågående jobb och kunder som vill boka in en elbesiktning. Med en receptionist som tar ärendet hamnar inget av det mellan stolarna.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en elfirma',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om, och vad som räknas som bråttom.',
    items: [
      ['Strömavbrott och jordfel', 'Kunden får berätta vad som har hänt. Låter det akut markeras ärendet som brådskande, och vid fara ber receptionisten kunden ringa 112.'],
      ['Laddbox och solceller', 'Förfrågningar om installation, ofta med en tidsgräns. Ni får ärendet och ringer tillbaka om pris och tid.'],
      ['Renovering och nya uttag', 'Kök, badrum eller garage som ska få ny el. Receptionisten antecknar vad kunden vill göra.'],
      ['Felsökning', 'Lampor som blinkar, uttag som inte fungerar eller en säkring som går. Ärendet hamnar i mejlet med kundens egna ord.'],
      ['Pågående jobb', 'En kund undrar när ni kommer tillbaka eller har en fråga om fakturan.'],
      ['Leverantörer och säljare', 'Antecknas kort, så att de inte tar tid från kunderna.'],
    ],
  },
  howNote: 'Säger kunden att strömmen är borta eller att något luktar bränt, markeras mejlet som brådskande.',
  example: {
    heading: 'Exempel: jordfelsbrytaren löser ut',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en elfirma en vardagskväll.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel El. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jordfelsbrytaren löser ut hela tiden och vi har ingen ström i köket.'],
      ['receptionist', 'Okej, jordfelsbrytaren löser ut och köket är utan ström. Jag antecknar att det är bråttom. Vad heter du, för- och efternamn?'],
      ['kund', 'Anders Exempel.'],
      ['receptionist', 'Anders, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Anders. Jag har antecknat allt, och någon från firman ringer dig så snart de kan. Ha en fin kväll, hejdå.'],
    ],
    mailSummary: 'Brådskande: jordfelsbrytaren löser ut upprepade gånger, köket saknar ström.',
  },
  faq: [
    [
      'Kan receptionisten ge råd om elfel?',
      'Nej. Den ger inga tekniska råd och hittar aldrig på svar. Vid fara ber den kunden ringa 112, och annars antecknar den ärendet så att ni kan ringa upp.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Fungerar det om samtalen går till montörernas mobiler?',
      'Ja. Varje mobil kan koppla vidare samtal som inte besvaras till receptionisten. Ni får alla ärenden samlade, oavsett vem kunden ringde.',
    ],
    [
      'Kan den boka in ett jobb i vår kalender?',
      'Nej. Den lovar att ni ringer tillbaka, och ni bokar tiden själva när ni pratar med kunden.',
    ],
    [
      'Hur ser vi vilka samtal som är bråttom?',
      'Brådskande ärenden markeras tydligt i mejlet och i översikten, så att ni ser dem först.',
    ],
  ],
  related: ['vvs', 'bygg-och-hantverkare', 'takarbeten'],
}

export default page
