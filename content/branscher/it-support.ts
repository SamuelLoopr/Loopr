import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'it-support',
  name: 'IT-support',
  title: 'Digital receptionist för IT-konsulter och IT-support',
  description:
    'Ute hos en kund när nästa ringer om en server som inte svarar? Loopr tar samtalen åt er IT-firma, antecknar felet och mejlar ärendet direkt till er.',
  h1: 'Digital receptionist för IT-support – fånga varje ärende, även när ni är hos kund',
  eyebrow: 'För IT-konsulter och IT-supportföretag',
  intro: [
    'En liten IT-firma har ofta några tekniker som är ute hos kunder eller sitter djupt i ett felsökningsjobb. Telefonen ringer, men att släppa ett pågående problem för att ta nästa fungerar inte.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot ärendet, antecknar vilket företag det gäller och vad som har hänt, och skickar det till er på mejl. Ni prioriterar och ringer tillbaka.',
  ],
  situation: {
    heading: 'Därför missar IT-firmor samtal',
    paragraphs: [
      'IT-support handlar ofta om att lösa ett problem i taget. En tekniker som sitter med en kund i telefon eller är på plats på ett kontor kan inte svara på nästa samtal.',
      'Kunderna ringer när något har slutat fungera: mejlen går inte fram, en skrivare krånglar, en server svarar inte. För dem känns allt bråttom, och ett obesvarat samtal gör det värre.',
      'Till det kommer nya kunder som vill ha hjälp, leverantörer och frågor om licenser och fakturor. Med en receptionist som tar emot allt kan ni ta ärendena i rätt ordning.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en IT-firma',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Driftstörningar', 'Server, nätverk eller mejl som inte fungerar. Markeras som brådskande om flera är drabbade.'],
      ['Supportärenden', 'En användare har ett problem med datorn eller ett program. Receptionisten antecknar vad som har hänt.'],
      ['Nya användare och behörigheter', 'Någon ska börja eller sluta och behöver konton fixade.'],
      ['Nya kunder', 'Ett företag vill ha IT-support. Receptionisten antecknar storlek och vad de behöver.'],
      ['Licenser och fakturor', 'Frågor om abonnemang och kostnader. Ni ringer tillbaka.'],
      ['Leverantörer', 'Antecknas kort.'],
    ],
  },
  howNote: 'Säger kunden att hela kontoret är utan internet eller mejl, markeras ärendet som brådskande.',
  example: {
    heading: 'Exempel: mejlen fungerar inte',
    context: 'Påhittat samtal. Så här kan det låta när en kund ringer en IT-firma en måndag morgon.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel IT. Jag är företagets digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, ingen på kontoret får in några mejl sedan i morse.'],
      ['receptionist', 'Okej, ingen på kontoret får mejl sedan i morse. Jag antecknar att det är bråttom. Vilket företag ringer du från?'],
      ['kund', 'Exempel Konsult AB. Jag heter Per Exempel.'],
      ['receptionist', 'Per på Exempel Konsult AB, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Per. En tekniker ringer dig så snart de kan. Hejdå.'],
    ],
    mailSummary: 'Brådskande: Exempel Konsult AB, ingen på kontoret får mejl sedan i morse.',
  },
  faq: [
    [
      'Kan receptionisten felsöka åt kunden?',
      'Nej. Den ger ingen teknisk hjälp och hittar aldrig på lösningar. Den antecknar felet, så att en tekniker kan ringa tillbaka.',
    ],
    [
      'Frågar den efter lösenord?',
      'Nej, aldrig. Den frågar efter namn, företag och vad som har hänt.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan ärendena hamna i vårt ärendesystem?',
      'Ärendena kommer som mejl. Tar ert ärendesystem emot ärenden via mejl kan ni skicka dem dit.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['redovisningsbyra', 'elektriker', 'advokat-och-juridik'],
}

export default page
