import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'vvs',
  name: 'VVS',
  title: 'Digital receptionist för VVS-firmor',
  description:
    'Står ni i ett badrum när telefonen ringer? Loopr svarar åt er VVS-firma, tar ärendet och mejlar det direkt. Akuta läckor markeras som brådskande.',
  h1: 'Digital receptionist för VVS-firmor – missa aldrig ett samtal',
  eyebrow: 'För VVS-firmor och rörmokare',
  intro: [
    'Telefonen ringer alltid när du ligger under en diskbänk med händerna fulla. Du kan inte svara, och kunden som ringer om ett stopp i avloppet väntar sällan. Hon ringer nästa firma på listan.',
    'Loopr är en digital receptionist som svarar när ni inte hinner. Den tar reda på vem som ringer och vad det gäller, och skickar ärendet till er på mejl medan kunden fortfarande har telefonen i handen.',
  ],
  situation: {
    heading: 'Därför missar VVS-firmor samtal',
    paragraphs: [
      'I en liten VVS-firma är det ofta samma personer som jobbar ute och svarar i telefon. Mitt i en rörinstallation, med lödlampan tänd eller vatten på golvet, går det inte att prata med en ny kund. Samtalen hamnar i röstbrevlådan, och få lämnar meddelanden där.',
      'Många samtal kommer dessutom på fel tid för er. En läcka upptäcks på kvällen, ett stopp på en söndag, en offertförfrågan på lunchen när alla sitter i bilen mellan två jobb. Den som ringer om ett akut problem vill få tag på någon direkt, och ringer vidare om ingen svarar.',
      'Det är inte bara akuta samtal som försvinner. En kund som funderar på att renovera badrummet ringer ofta två eller tre firmor samma dag. Den som svarar först, eller i alla fall hör av sig först, har ett försprång.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en VVS-firma',
    intro: 'Det här är typiska ärenden. Receptionisten tar namnet och vad det gäller, och ni bestämmer vad som händer sedan.',
    items: [
      ['Läckor och vattenskador', 'Kunden får säga var det läcker och hur illa det är. Ärendet markeras som brådskande, så att ni ser det först.'],
      ['Stopp i avlopp och toalett', 'Ett vanligt samtal som ofta är bråttom. Receptionisten antecknar adressen om kunden nämner den.'],
      ['Offertförfrågningar', 'Badrumsrenovering, byte av varmvattenberedare eller nya rör. Ni får ärendet och ringer tillbaka för att prata pris och tid.'],
      ['Mindre jobb', 'En droppande blandare, en toalett som ska bytas eller en diskmaskin som ska kopplas in.'],
      ['Befintliga kunder', 'Någon undrar när ni kommer, vill flytta en tid eller har en fråga om fakturan.'],
      ['Leverantörer och säljare', 'Antecknas kort, så att de inte tar tid från de samtal som spelar roll.'],
    ],
  },
  howNote:
    'Säger kunden att vattnet sprutar eller att det är stopp, markeras mejlet som brådskande och hamnar överst.',
  example: {
    heading: 'Exempel: en läcka en söndagskväll',
    context: 'Påhittat samtal. Så här kan det låta när någon ringer er VVS-firma utanför arbetstid.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel VVS. Jag är firmans digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, det läcker under diskbänken. Jag har stängt av vattnet men det står vatten i skåpet.'],
      ['receptionist', 'Okej, en läcka under diskbänken. Jag antecknar att det är bråttom. Vad heter du, för- och efternamn?'],
      ['kund', 'Lena Exempelsson.'],
      ['receptionist', 'Lena, stämmer det?'],
      ['kund', 'Ja.'],
      ['receptionist', 'Tack Lena. Jag har antecknat allt, och någon från firman ringer dig så snart de kan. Ha en fin kväll, hejdå.'],
    ],
    mailSummary:
      'Brådskande: läcka under diskbänken. Kunden har stängt av vattnet men det står vatten i skåpet.',
  },
  faq: [
    [
      'Kan receptionisten skicka ut någon på jour?',
      'Nej. Den lovar inte att någon kommer ut. Den tar ärendet, markerar det som brådskande och ni får mejlet direkt. Sedan bestämmer ni själva om och när ni åker.',
    ],
    [
      'Vad säger den om kunden frågar vad det kostar?',
      'Den hittar aldrig på priser. Den antecknar frågan, så att ni kan svara när ni ringer tillbaka.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar vidare de samtal ni inte hinner ta, till exempel när ingen svarar inom några signaler eller efter arbetstid.',
    ],
    [
      'Hur får vi ärendena?',
      'Som ett mejl efter varje samtal, med namn, nummer och en kort sammanfattning. Alla samtal finns också i en översikt, där ni kan bocka av det ni har ringt upp.',
    ],
    [
      'Vad händer om tekniken krånglar?',
      'Då kan samtalet kopplas till ett reservnummer som ni väljer, till exempel en mobil. Kunden blir inte stående i en tyst linje.',
    ],
  ],
  related: ['elektriker', 'bygg-och-hantverkare', 'takarbeten'],
}

export default page
