import type { Caption } from '@remotion/captions'
import tandvardCaptions from '../public/tandvard/captions.json'
import bemanningCaptions from '../public/bemanning/captions.json'

// Manus för branschvideorna. Allt är påhittat: företag, namn, nummer, ärenden.
// Tiderna (s) följer ljudet från scripts/tts.mjs.

export interface Story {
  id: 'tandvard' | 'bemanning'
  company: string
  caller: { name: string; phone: string; initials: string }
  lines: { who: 'receptionist' | 'caller'; from: number; to: number }[]
  callerLabel: string
  captions: Caption[]
  mail: { badge: string; urgent: boolean; title: string; fields: [string, string][] }
  dash: { badge: string; tone: 'urgent' | 'free'; what: string; rows: { name: string; what: string; when: string }[] }
  outro: [string, string]
}

export const STORIES: Record<Story['id'], Story> = {
  tandvard: {
    id: 'tandvard',
    company: 'Tandkliniken',
    caller: { name: 'Sara Lind', phone: '070-123 45 67', initials: 'SL' },
    lines: [
      { who: 'receptionist', from: 3.0, to: 5.3 },
      { who: 'caller', from: 5.3, to: 9.4 },
    ],
    callerLabel: 'Patienten',
    captions: tandvardCaptions as Caption[],
    mail: {
      badge: 'Avbokning',
      urgent: false,
      title: 'Avbokning i morgon 10:00',
      fields: [['Namn', 'Sara Lind'], ['Nummer', '070-123 45 67'], ['Tid', 'I morgon 10:00'], ['Önskar', 'Ny tid nästa vecka']],
    },
    dash: {
      badge: 'Ledig tid',
      tone: 'free',
      what: 'I morgon 10:00 är ledig',
      rows: [
        { name: 'Jonas Ek', what: 'Ny patient, vill boka', when: 'i går 16:40' },
        { name: 'Maria Holm', what: 'Fråga om öppettider', when: 'i går 11:05' },
        { name: 'Per Nyström', what: 'Flyttar sin tid', when: 'tis 08:12' },
      ],
    },
    outro: ['Fyll tiden innan den ', 'blir tom.'],
  },
  bemanning: {
    id: 'bemanning',
    company: 'Bemanningsfirman',
    caller: { name: 'Erik Lund', phone: '070-234 56 78', initials: 'EL' },
    lines: [
      { who: 'receptionist', from: 3.0, to: 5.48 },
      { who: 'caller', from: 5.48, to: 9.4 },
    ],
    callerLabel: 'Kunden',
    captions: bemanningCaptions as Caption[],
    mail: {
      badge: 'Brådskande',
      urgent: true,
      title: 'Beställning: två lagerarbetare i morgon',
      fields: [['Företag', 'Byggvaror AB'], ['Kontakt', 'Erik Lund'], ['Nummer', '070-234 56 78'], ['Behov', '2 lagerarbetare, i morgon']],
    },
    dash: {
      badge: 'Brådskande',
      tone: 'urgent',
      what: '2 lagerarbetare i morgon',
      rows: [
        { name: 'Maria Sund', what: 'Kandidat, undersköterska', when: 'i går 16:40' },
        { name: 'Ali Karimi', what: 'Frånvaro, uppdrag Lager B', when: 'i går 06:10' },
        { name: 'Lena Berg', what: 'Kandidat, truckförare', when: 'tis 08:12' },
      ],
    },
    outro: ['Missa aldrig en ', 'beställning.'],
  },
}
