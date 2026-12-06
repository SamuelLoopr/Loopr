import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'hemtjanst-och-hushallsnara-tjanster',
  name: 'Hemtjänst och hushållsnära tjänster',
  title: 'Digital receptionist för hemtjänst och hushållsnära tjänster',
  description:
    'Personalen är hos kunderna och kontoret är tomt. Loopr svarar åt er hemtjänst eller ert serviceföretag, tar emot ärendet och mejlar det direkt till rätt person.',
  h1: 'Digital receptionist för hemtjänst – ingen som ringer blir utan svar',
  eyebrow: 'För hemtjänst och hushållsnära tjänster',
  intro: [
    'I hemtjänsten och hos företag med hushållsnära tjänster är personalen ute hos kunderna större delen av dagen. Det är bra för kunderna, men det gör att telefonen på kontoret ofta ringer utan att någon svarar.',
    'Loopr är en digital receptionist som svarar åt er. Den lyssnar på vad det gäller, antecknar vem som ringer och skickar ärendet till er på mejl. Frågor om vård och hälsa tar den inte ställning till. Den tar emot ärendet, och er personal ringer tillbaka.',
  ],
  situation: {
    heading: 'Därför missar hemtjänsten samtal',
    paragraphs: [
      'Den som samordnar besöken är ofta själv ute en del av dagen, eller sitter i telefon med en annan kund. Under morgon och eftermiddag, när besöken är som flest, är det svårt att hinna svara på allt som ringer in.',
      'De som ringer är ofta anhöriga som vill fråga om en tid, meddela att mamma är på sjukhus eller att ett besök ska ställas in. För dem är det viktigt att få svar och veta att beskedet har kommit fram.',
      'Till det kommer nya kunder som undrar om ni har plats, företag som vill ha hjälp med hushållsnära tjänster och kommunens handläggare. Ett samtal som inte blir besvarat kan bli ett besked som aldrig når fram.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt hemtjänsten',
    intro: 'Exempel på vanliga ärenden. Receptionisten antecknar vad det gäller, och er personal tar resten.',
    items: [
      ['Ändrade eller inställda besök', 'En kund eller anhörig meddelar att ett besök ska flyttas eller ställas in. Står tydligt i mejlet.'],
      ['Anhöriga med frågor', 'Receptionisten antecknar frågan och lovar att personalen ringer tillbaka. Den ger inga besked om kundens hälsa.'],
      ['Nya kunder', 'Någon vill veta om ni kan hjälpa till med städ, tvätt, inköp eller sällskap.'],
      ['Hushållsnära tjänster', 'Förfrågningar om städning, fönsterputs eller trädgårdshjälp.'],
      ['Handläggare och samarbetspartner', 'Antecknas med namn och vad det gäller, så att rätt person kan ringa upp.'],
      ['Om det låter akut', 'Låter det som att någon behöver vård direkt ber receptionisten kunden ringa 112, och markerar ärendet som brådskande.'],
    ],
  },
  howNote: 'Receptionisten frågar aldrig efter personnummer och ger inga råd om hälsa eller medicin.',
  example: {
    heading: 'Exempel: en anhörig ställer in ett besök',
    context: 'Påhittat samtal. Så här kan det låta när en anhörig ringer en hemtjänst en förmiddag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Omsorg. Jag är företagets digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag ringer för min pappa. Han ska inte ha något besök i morgon, han är bortrest.'],
      ['receptionist', 'Okej, besöket hos din pappa i morgon ställs in. Vad heter du, för- och efternamn?'],
      ['kund', 'Karin Exempel. Pappa heter Olle Exempel.'],
      ['receptionist', 'Karin, och din pappa Olle. Stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Karin. Jag har antecknat det, och personalen hör av sig om något är oklart. Hejdå.'],
    ],
    mailSummary: 'Inställt besök: Olle Exempel ska inte ha besök i morgon, är bortrest. Anhörig ringde.',
  },
  faq: [
    [
      'Kan receptionisten svara på frågor om en kunds hälsa?',
      'Nej. Den tar emot ärendet och lovar att personalen ringer tillbaka i alla frågor om hälsa, vård och medicin. Den ger inga råd och lämnar inga uppgifter om kunder.',
    ],
    [
      'Frågar den efter personnummer?',
      'Nej. Den frågar efter namn och vad det gäller. Personnummer och journaluppgifter hanterar er personal, inte receptionisten.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Vad händer om någon ringer och det är akut?',
      'Låter det som att någon behöver vård direkt ber receptionisten personen ringa 112. Ärendet markeras som brådskande i mejlet.',
    ],
    [
      'Kan den kopplas till vårt verksamhetssystem?',
      'Nej. Ärendena kommer som mejl och finns i en egen översikt. Ni för själva in det som behövs i ert system.',
    ],
  ],
  related: ['stad-och-flytt', 'tradgard', 'bemanning'],
}

export default page
