import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'dacktjanst',
  name: 'Däckverkstad',
  title: 'Digital receptionist för däckverkstäder',
  description:
    'Under däckbytessäsongen ringer telefonen hela dagen. Loopr svarar åt er däckverkstad, antecknar vad kunden behöver och mejlar det direkt till er.',
  h1: 'Digital receptionist för däckverkstäder – klara rusningen vid däckbytet',
  eyebrow: 'För däckverkstäder och däckhotell',
  intro: [
    'Två gånger om året ringer alla samtidigt. När det blir dags för vinterdäck, eller när snön har smält, vill hela stan byta däck samma vecka. Telefonen ringer oavbrutet medan ni står med mutterdragaren.',
    'Loopr är en digital receptionist som svarar åt er. Den tar flera samtal samtidigt, antecknar vad kunden behöver och skickar det till er på mejl. Ingen får upptaget, och ni ringer tillbaka i den ordning ni vill.',
  ],
  situation: {
    heading: 'Därför missar däckverkstäder samtal',
    paragraphs: [
      'Under däckbytessäsongen är trycket enormt. Varje mekaniker byter däck i en jämn ström, och den som svarar i telefon hinner inte med alla samtal. Många kunder får upptaget eller ger upp innan någon svarar.',
      'Den första snön gör det värre. Plötsligt vill alla ha vinterdäck på direkten, och den som inte får svar ringer en annan verkstad. En del av dem blir aldrig kunder igen.',
      'Resten av året handlar samtalen om punkteringar, nya däck och frågor om däckhotellet. Färre samtal, men de kommer när ni redan är mitt i ett jobb.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en däckverkstad',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Däckbyte', 'Kunden vill byta till vinter- eller sommardäck. Receptionisten antecknar namn och om däcken förvaras hos er.'],
      ['Däckhotell', 'Frågor om förvaring eller om däcken ska hämtas ut.'],
      ['Punktering', 'Kunden har fått punktering och vill ha hjälp snabbt. Markeras som brådskande.'],
      ['Nya däck och fälgar', 'Förfrågningar om att köpa nytt. Ni ringer tillbaka med pris och förslag.'],
      ['Hjulinställning och balansering', 'Kunden märker att bilen drar eller vibrerar.'],
      ['Företag med flera bilar', 'Firmor som vill boka däckbyte för hela vagnparken.'],
    ],
  },
  howNote: 'Under rusningen kommer varje samtal som ett eget mejl, så att ni kan ta dem i tur och ordning.',
  example: {
    heading: 'Exempel: dags för vinterdäck',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en däckverkstad samma dag som den första snön.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Däck. Jag är verkstadens digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag vill byta till vinterdäck så snart som möjligt. Däcken står hos er.'],
      ['receptionist', 'Okej, byte till vinterdäck, och däcken står hos er. Vad heter du, för- och efternamn?'],
      ['kund', 'Emma Exempel.'],
      ['receptionist', 'Emma, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Emma. Någon från verkstaden ringer dig och bokar en tid. Hejdå.'],
    ],
    mailSummary: 'Bokningsförfrågan: byte till vinterdäck, däcken förvaras på däckhotellet. Vill ha tid snarast.',
  },
  faq: [
    [
      'Hur många samtal kan receptionisten ta samtidigt?',
      'Den tar flera samtal på en gång, så kunderna får inte upptaget även när det ringer mycket.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den ge kunden en tid direkt?',
      'Nej. Den tar emot förfrågan, och ni bokar tiden när ni ringer tillbaka.',
    ],
    [
      'Kan den svara på priser för däckbyte?',
      'Nej. Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara när ni ringer upp.',
    ],
    [
      'Kan vi bara använda den under däcksäsongen?',
      'Ja. Ni bestämmer själva när samtal ska kopplas vidare, och kan stänga av när ni vill.',
    ],
  ],
  related: ['bilverkstad', 'elektriker', 'bygg-och-hantverkare'],
}

export default page
