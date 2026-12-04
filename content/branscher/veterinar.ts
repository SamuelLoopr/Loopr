import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'veterinar',
  name: 'Veterinär',
  title: 'Digital receptionist för veterinärkliniker',
  description:
    'Oroliga djurägare ringer medan personalen är i behandlingsrummet. Loopr svarar åt er veterinärklinik, tar emot ärendet och mejlar det direkt till er.',
  h1: 'Digital receptionist för veterinärer – ingen djurägare blir utan svar',
  eyebrow: 'För veterinärkliniker och djursjukhus',
  intro: [
    'Den som ringer en veterinär är ofta orolig. Hunden har ätit något den inte borde, katten äter inte, eller det är dags för vaccination och tiderna tar slut. Samtidigt är personalen i behandlingsrummet och receptionen har djurägare vid disken.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot ärendet, antecknar djurägarens namn, djuret och vad det gäller, och skickar det till er på mejl. I alla frågor om djurets hälsa lovar den att personalen ringer tillbaka.',
  ],
  situation: {
    heading: 'Därför missar veterinärkliniker samtal',
    paragraphs: [
      'På en mindre klinik är det samma personer som tar emot djur, assisterar vid behandlingar och svarar i telefon. När väntrummet är fullt och en operation pågår hinner ingen svara.',
      'Djurägare ringer när något känns fel, och de vill få veta att någon har hört dem. Ett obesvarat samtal gör dem ännu mer oroliga, och de ringer en annan klinik.',
      'Till det kommer allt det vanliga: vaccinationer, kloklippning, recept som ska förnyas och frågor om räkningar. Det är samtal som inte är bråttom, men som tar mycket tid när alla kommer på en gång.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en veterinärklinik',
    intro: 'Exempel på vanliga ärenden. Receptionisten tar emot ärendet, och er personal sköter resten.',
    items: [
      ['Sjukt eller skadat djur', 'Djurägaren beskriver kort vad som har hänt. Ärendet markeras som brådskande och personalen ringer tillbaka.'],
      ['Vaccination och hälsokontroll', 'Djurägaren vill boka en tid. Receptionisten antecknar djurslag och namn.'],
      ['Receptförnyelse', 'Antecknas, så att veterinären kan ta ställning.'],
      ['Frågor om djurets hälsa', 'Receptionisten ger inga råd. Den antecknar frågan och lovar att personalen ringer tillbaka.'],
      ['Av- och ombokningar', 'Står tydligt i mejlet.'],
      ['Räkningar och försäkring', 'Frågor om fakturor eller försäkringsärenden.'],
    ],
  },
  howNote: 'Receptionisten ger inga råd om djurets hälsa. Låter det akut ber den djurägaren kontakta en akutklinik.',
  example: {
    heading: 'Exempel: hunden har ätit något',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en veterinärklinik en eftermiddag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Djurklinik. Jag är klinikens digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, min hund har ätit en strumpa och kräks nu.'],
      ['receptionist', 'Okej, din hund har ätit en strumpa och kräks. Jag antecknar att det är bråttom. Vad heter du, för- och efternamn?'],
      ['kund', 'Linda Exempel. Hunden heter Bosse.'],
      ['receptionist', 'Linda, och hunden Bosse. Stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Linda. Någon från kliniken ringer dig så snart de kan. Blir det värre, kontakta en djurakut. Hejdå.'],
    ],
    mailSummary: 'Brådskande: hunden Bosse har ätit en strumpa och kräks.',
  },
  faq: [
    [
      'Kan receptionisten ge råd om ett sjukt djur?',
      'Nej. Den tar emot ärendet och lovar att personalen ringer tillbaka i alla medicinska frågor. Den ger inga råd.',
    ],
    [
      'Har den tillgång till journalerna?',
      'Nej. Den läser och skriver inget i journalerna och frågar inte efter personnummer. Den antecknar bara namn, djur och vad det gäller.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den boka in djuret direkt?',
      'Nej. Den tar emot önskemålet, och er personal bokar tiden.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['tandlakare', 'kiropraktor-och-fysioterapi', 'skadedjur'],
}

export default page
