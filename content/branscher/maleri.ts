import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'maleri',
  name: 'Måleri',
  title: 'Digital receptionist för målerifirmor',
  description:
    'Med penseln i handen hinner ni inte svara. Loopr tar samtalen åt er målerifirma, antecknar vad kunden vill måla och var, och mejlar ärendet direkt.',
  h1: 'Digital receptionist för målerifirmor – missa inga förfrågningar',
  eyebrow: 'För målare och målerifirmor',
  intro: [
    'En målare med färg på händerna och en roller i ena handen svarar inte i telefon. Det gör ingen annan heller i en liten målerifirma. Samtalet går obesvarat, och kunden som ville ha en offert på en fasad ringer någon annan.',
    'Loopr är en digital receptionist som svarar åt er. Den frågar vad kunden vill måla, inne eller ute, och var, och skickar det till er på mejl. Ni ringer tillbaka när ni tar en paus.',
  ],
  situation: {
    heading: 'Därför missar målerifirmor samtal',
    paragraphs: [
      'Målning är ett jobb där det är svårt att avbryta sig. Färgen torkar, tejpen sitter, och att ta av handskarna för att svara tar tid. Många målare låter därför telefonen ringa och ringer tillbaka på kvällen.',
      'Problemet är att efterfrågan är säsongsbunden. På våren och försommaren vill alla ha fasaden eller staketet målat på en gång, och de ringer flera firmor samtidigt. Den som svarar eller hör av sig först har ett försprång.',
      'Inomhus är det ofta flyttar och renoveringar som styr. Någon ska sälja lägenheten och vill ha den målad innan visning, eller har fått nycklarna och vill måla innan inflytt. De har en tidsgräns och väntar sällan.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en målerifirma',
    intro: 'Exempel på vanliga ärenden. Receptionisten tar namn och vad det gäller, och ni ringer tillbaka.',
    items: [
      ['Fasad och utvändigt', 'Hus, staket, fönster eller garage. Receptionisten antecknar vad som ska målas.'],
      ['Invändig målning', 'Lägenhet, rum eller trapphus. Ofta inför en försäljning eller inflyttning.'],
      ['Tapetsering', 'Kunden vill byta tapet i ett eller flera rum.'],
      ['Spackling och reparationer', 'Mindre jobb som hål i väggar, sprickor eller fuktfläckar.'],
      ['Föreningar och företag', 'Trapphus, lokaler eller hela fastigheter. Ärendet antecknas så att ni kan räkna på det.'],
      ['Pågående jobb', 'En kund vill ändra färg, undrar när ni kommer eller har frågor om fakturan.'],
    ],
  },
  howNote: 'Säger kunden att det finns en tidsgräns, till exempel en visning, står det i mejlet.',
  example: {
    heading: 'Exempel: målning inför en visning',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en målerifirma en tisdag förmiddag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Måleri. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, vi ska sälja lägenheten och vill ha den målad innan visningen om tre veckor.'],
      ['receptionist', 'Okej, målning av lägenheten innan visningen om tre veckor. Det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Erik Exempel.'],
      ['receptionist', 'Erik, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Erik. Jag har antecknat allt, och någon från firman ringer dig och går igenom det. Ha en fin dag, hejdå.'],
    ],
    mailSummary: 'Offertförfrågan: invändig målning av lägenhet inför visning om tre veckor.',
  },
  faq: [
    [
      'Kan receptionisten lova att vi hinner före ett visst datum?',
      'Nej. Den lovar inget om tider. Den antecknar kundens datum, så att ni kan bedöma det när ni ringer tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan vi ändra vad den frågar om?',
      'Ja. Vill ni att den alltid frågar om det gäller inne eller ute, eller vilket område kunden bor i, så lägger vi in det.',
    ],
    [
      'Hur får vi ärendena?',
      'Som ett mejl efter varje samtal, med namn, nummer och en kort sammanfattning. Alla samtal finns också samlade i en översikt.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['bygg-och-hantverkare', 'takarbeten', 'stad-och-flytt'],
}

export default page
