// Kör: npx tsx --test lib/sales-roleplay.test.ts
// Alla samtal här är påhittade.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Turn } from '@/lib/call-transcript'
import { ROLEPLAY_MARK, withoutRolePlay } from '@/lib/sales-roleplay'

const R = (text: string): Turn => ({ speaker: 'receptionist', text })
const C = (text: string): Turn => ({ speaker: 'caller', text })

test('rollspelet tas bort mellan start och slutfras', () => {
  const out = withoutRolePlay([
    C('Jag heter Kim och har en städfirma.'),
    R('Då testar vi. Städhjälpen, hej! Vad gäller det?'),
    C('Jag heter Påhittad Person, ring 070-000 00 00.'),
    R('Tack, någon ringer upp. Så skulle det låta för era kunder. Vad tyckte du?'),
    C('Bra!'),
  ])
  assert.deepEqual(out.map(t => t.text), [
    'Jag heter Kim och har en städfirma.', 'Då testar vi.', ROLEPLAY_MARK, 'Vad tyckte du?', 'Bra!',
  ])
})

test('utan slutfras klipps rollen fram till erbjudandet om demonummer', () => {
  const out = withoutRolePlay([
    C('Jag heter Kim och har en städfirma.'),
    R('Städhjälpen, hej! Vad gäller det?'),
    C('Jag heter Påhittad Person och vill boka storstädning.'),
    R('Jag antecknar det. Vill ni ha ett eget demonummer som svarar som er, så ni kan testa själva?'),
    C('Ja gärna.'),
  ])
  assert.deepEqual(out.map(t => t.text), [
    'Jag heter Kim och har en städfirma.',
    ROLEPLAY_MARK,
    'Vill ni ha ett eget demonummer som svarar som er, så ni kan testa själva?',
    'Ja gärna.',
  ])
  assert.ok(!out.some(t => t.text.includes('Påhittad')))
})

test('utan slutfras och utan erbjudande tas allt från starten bort', () => {
  const out = withoutRolePlay([
    C('Hej, jag har en VVS-firma.'),
    R('Rörfixarna, hej! Vad gäller det?'),
    C('Jag heter Påhittad och har ett läckage.'),
  ])
  assert.deepEqual(out.map(t => t.text), ['Hej, jag har en VVS-firma.', ROLEPLAY_MARK])
})

test('samtal utan rollspel lämnas orört', () => {
  const turns = [C('Vad kostar det?'), R('Från 795 kr i månaden.')]
  assert.deepEqual(withoutRolePlay(turns), turns)
})
