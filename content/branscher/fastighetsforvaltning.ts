import type { IndustryPage } from '../types'

const page: IndustryPage = {
  slug: 'fastighetsforvaltning',
  name: 'Fastighetsförvaltning',
  title: 'Digital receptionist för fastighetsförvaltare',
  description:
    'Felanmälningar, vattenläckor och frågor från hyresgäster. Loopr svarar åt er fastighetsförvaltning, tar emot ärendet och mejlar det direkt till er.',
  h1: 'Digital receptionist för fastighetsförvaltare – ta emot felanmälningar dygnet runt',
  eyebrow: 'För fastighetsförvaltare och hyresvärdar',
  intro: [
    'Hyresgäster ringer när något går sönder: en kran som droppar, ett element som är kallt, en tvättstuga som inte fungerar. Förvaltaren och fastighetsskötaren är ute i husen, och telefonen på kontoret ringer utan svar.',
    'Loopr är en digital receptionist som svarar åt er. Den tar emot felanmälan, antecknar adress, lägenhet och vad som har hänt, och skickar ärendet till er på mejl. Vattenläckor och annat akut markeras som brådskande.',
  ],
  situation: {
    heading: 'Därför missar fastighetsförvaltare samtal',
    paragraphs: [
      'En förvaltare har ofta många fastigheter och mycket arbete utanför kontoret. Besiktningar, visningar och möten med föreningar gör att telefonen ofta ringer när ingen är på plats.',
      'Hyresgästerna ringer när de upptäcker ett fel, ofta på kvällar och helger. Får de inget svar blir de irriterade, och ett litet fel kan bli en större skada om det inte tas om hand.',
      'Det kommer också samtal från nya hyresgäster, föreningar, entreprenörer och grannar. Alla ska få svar, och alla ärenden ska hamna hos rätt person.',
    ],
  },
  calls: {
    heading: 'Samtal som receptionisten tar åt en fastighetsförvaltare',
    intro: 'Exempel på vanliga ärenden. Ni bestämmer vad receptionisten ska fråga om.',
    items: [
      ['Felanmälan', 'Kran, element, ventilation, tvättstuga eller dörr. Receptionisten antecknar adress, lägenhet och vad som har hänt.'],
      ['Vattenläckor och akuta fel', 'Markeras som brådskande, så att ni ser dem först i mejlet och i översikten.'],
      ['Störningar', 'En hyresgäst klagar på grannar eller buller. Antecknas med adress och tid.'],
      ['Lediga lägenheter och lokaler', 'Någon vill hyra. Receptionisten antecknar vad personen söker.'],
      ['Föreningar och styrelser', 'Frågor från bostadsrättsföreningar ni förvaltar.'],
      ['Entreprenörer', 'Hantverkare som behöver nycklar eller har frågor om ett jobb.'],
    ],
  },
  howNote: 'Säger hyresgästen att det läcker vatten eller att något är farligt, markeras mejlet som brådskande.',
  example: {
    heading: 'Exempel: en vattenläcka i badrummet',
    context: 'Påhittat samtal. Så här kan det låta när en hyresgäst ringer en lördagskväll.',
    lines: [
      ['receptionist', 'Hej, du har kommit till Exempel Fastigheter. Jag är bolagets digitala receptionist, och samtalet skrivs ner så att vi kan ringa tillbaka. Vad gäller det?'],
      ['kund', 'Hej, det läcker vatten under handfatet i badrummet och det slutar inte.'],
      ['receptionist', 'Okej, det läcker under handfatet och slutar inte. Jag antecknar att det är bråttom. Vilken adress och lägenhet gäller det?'],
      ['kund', 'Exempelvägen 12, lägenhet 1102.'],
      ['receptionist', 'Tack. Vad heter du, för- och efternamn?'],
      ['kund', 'Ahmed Exempel.'],
      ['receptionist', 'Ahmed, stämmer det? Bra. Någon ringer dig så snart de kan. Hejdå.'],
    ],
    mailSummary: 'Brådskande: vattenläcka under handfatet, Exempelvägen 12, lgh 1102.',
  },
  faq: [
    [
      'Kan receptionisten skicka ut en fastighetsskötare?',
      'Nej. Den tar emot felanmälan och skickar den till er. Ni bestämmer vem som åker ut.',
    ],
    [
      'Är det en AI-receptionist?',
      'Ja, den drivs av AI. Den säger själv i början av samtalet att den är en digital receptionist och att samtalet skrivs ner.',
    ],
    [
      'Kan den kopplas till vårt felanmälningssystem?',
      'Nej. Ärendena kommer som mejl och finns i en egen översikt. Ni för in dem i ert system.',
    ],
    [
      'Svarar den på kvällar och helger?',
      'Ja, den svarar dygnet runt. Akuta ärenden markeras som brådskande.',
    ],
    [
      'Behöver vi byta telefonnummer?',
      'Nej. Ni behåller ert nummer och kopplar bara vidare de samtal ni inte hinner ta.',
    ],
  ],
  related: ['vvs', 'lassmed', 'skadedjur'],
}

export default page
