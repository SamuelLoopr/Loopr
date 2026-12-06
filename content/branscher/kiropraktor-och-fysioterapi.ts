import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'kiropraktor-och-fysioterapi',
  name: 'Kiropraktor och fysioterapi',
  title: 'Digital receptionist för kiropraktorer och fysioterapeuter',
  description:
    'Händerna på en patient och telefonen ringer. Loopr svarar åt er klinik, tar emot bokningsönskemål och ärenden och mejlar dem direkt till er.',
  h1: 'Digital receptionist för kiropraktorer och fysioterapeuter – fokus på patienten',
  eyebrow: 'För kiropraktorer, fysioterapeuter och naprapater',
  intro: [
    'När du behandlar en patient har du händerna fulla och fokus på personen på britsen. Telefonen får ringa. Men den som ringde hade ont i ryggen och ville ha en tid, och hon väntar inte till i morgon.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot önskemål om tider, avbokningar och frågor och skickar dem till er på mejl. I frågor om besvär och behandling lovar den att ni ringer tillbaka.',
  ],
  situation: {
    heading: 'Därför missar kliniker samtal',
    paragraphs: [
      'De flesta mindre kliniker har ingen reception. Behandlaren tar själv emot patienterna och svarar i telefon mellan besöken. Under en behandling går det inte att svara.',
      'Patienterna ringer ofta när det gör ont: ett ryggskott på morgonen, en nacke som låst sig. De vill ha en tid samma dag eller nästa, och ringer flera kliniker tills någon svarar.',
      'Avbokningar och ombokningar kommer också i telefon. Missas de står behandlingsrummet tomt, trots att någon annan gärna hade tagit tiden.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en klinik',
    intro: 'Exempel på vanliga ärenden. Receptionisten tar emot ärendet, och ni sköter resten.',
    items: [
      ['Nya patienter', 'Någon har ont och vill ha en första tid. Receptionisten antecknar kort vad det gäller.'],
      ['Akuta besvär', 'Ryggskott eller låst nacke. Markeras som brådskande så att ni ser det först.'],
      ['Av- och ombokningar', 'Står tydligt i mejlet, så att ni kan fylla tiden.'],
      ['Frågor om behandling', 'Receptionisten ger inga råd. Den antecknar frågan och lovar att ni ringer tillbaka.'],
      ['Remisser och försäkringsbolag', 'Antecknas med namn och vad det gäller.'],
      ['Företagskunder', 'Arbetsgivare som vill boka behandlingar för sin personal.'],
    ],
  },
  howNote: 'Receptionisten frågar inte efter personnummer, läser inga journaler och ger inga råd om besvär.',
  example: {
    heading: 'Exempel: ryggskott på morgonen',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en klinik en tisdag morgon.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Kiropraktik. Jag är klinikens digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag fick ryggskott i morse och undrar om ni har en tid i dag.'],
      ['receptionist', 'Okej, ryggskott i morse och du vill komma in i dag. Jag antecknar att det är bråttom. Vad heter du, för- och efternamn?'],
      ['kund', 'Johanna Exempel.'],
      ['receptionist', 'Johanna, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Johanna. Någon från kliniken ringer dig så snart de kan. Hejdå.'],
    ],
    mailSummary: 'Brådskande: ryggskott i morse, önskar tid i dag.',
  },
  faq: [
    [
      'Kan receptionisten ge råd om besvär eller övningar?',
      'Nej. Den tar emot ärendet och lovar att ni ringer tillbaka i alla medicinska frågor. Den ger inga råd.',
    ],
    [
      'Hanterar den personnummer eller journaler?',
      'Nej. Den frågar efter namn och vad det gäller. Den har ingen tillgång till journaler och frågar inte efter personnummer.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den boka in patienten direkt?',
      'Nej. Den tar emot önskemålet, och ni bokar tiden när ni ringer tillbaka.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['tandlakare', 'veterinar', 'skonhet-och-hudvard'],
}

export default page
