import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'skonhet-och-hudvard',
  name: 'Skönhet och hudvård',
  title: 'Digital receptionist för skönhetssalonger och hudvård',
  description:
    'Mitt i en behandling kan ni inte svara. Loopr tar samtalen åt er skönhets- eller hudvårdssalong och mejlar bokningsönskemål och frågor direkt till er.',
  h1: 'Digital receptionist för skönhetssalonger – lugn behandling, inga missade samtal',
  eyebrow: 'För skönhetssalonger, hudvård och naglar',
  intro: [
    'En ansiktsbehandling, en fransförlängning eller en nagelbehandling kräver lugn och fokus. Att avbryta för att svara i telefon förstör upplevelsen för kunden på britsen. Så telefonen får ringa.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot bokningsönskemål, avbokningar och frågor och skickar dem till er på mejl. Ni svarar när behandlingen är klar.',
  ],
  situation: {
    heading: 'Därför missar skönhetssalonger samtal',
    paragraphs: [
      'Många skönhetssalonger drivs av en eller två personer som har kunder hela dagen. Behandlingarna är långa, ofta en timme eller mer, och under den tiden finns ingen som kan svara.',
      'De som ringer vill ofta prata innan de bokar: om en behandling passar deras hud, hur lång tid den tar eller om det finns en tid före en fest. Får de inget svar bokar de någon annanstans.',
      'Avbokningar och förseningar är också vanliga. En kund som ringer och säger att hon blir en kvart sen behöver ni veta om, men det samtalet kommer ofta mitt i en annan behandling.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en salong',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Bokningsönskemål', 'Ansiktsbehandling, fransar, bryn, naglar eller vaxning. Receptionisten antecknar vad och när.'],
      ['Avbokningar och förseningar', 'Står tydligt i mejlet, så att ni kan planera om.'],
      ['Frågor inför en behandling', 'Receptionisten antecknar frågan. Den ger inga råd om hud eller hälsa, det gör ni när ni ringer tillbaka.'],
      ['Presentkort', 'Kunden vill köpa ett presentkort. Ni ringer tillbaka och ordnar det.'],
      ['Reklamationer', 'Något blev inte som kunden tänkt sig. Ni får veta vad hon säger.'],
      ['Leverantörer', 'Antecknas kort.'],
    ],
  },
  howNote: 'Säger kunden att hon har en allergi eller en hudåkomma, står det i mejlet så att ni kan ta upp det.',
  example: {
    heading: 'Exempel: en tid inför en fest',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer en skönhetssalong en torsdag.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Skönhet. Jag är salongens digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, jag vill boka fransförlängning före lördag, jag ska på bröllop.'],
      ['receptionist', 'Okej, fransförlängning före lördag. Det antecknar jag. Vad heter du, för- och efternamn?'],
      ['kund', 'Sofia Exempel.'],
      ['receptionist', 'Sofia, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Sofia. Någon från salongen hör av sig och ser om det finns en tid. Hejdå.'],
    ],
    mailSummary: 'Bokningsönskemål: fransförlängning före lördag, ska på bröllop.',
  },
  faq: [
    [
      'Kan receptionisten ge råd om hudvård?',
      'Nej. Den ger inga råd om hud eller hälsa. Den antecknar frågan, och ni svarar när ni ringer tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den boka in kunden direkt?',
      'Nej. Den tar emot önskemålet, och ni bekräftar tiden själva.',
    ],
    [
      'Kan den svara på priser?',
      'Nej. Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['frisor-och-salong', 'kiropraktor-och-fysioterapi', 'tandlakare'],
}

export default page
