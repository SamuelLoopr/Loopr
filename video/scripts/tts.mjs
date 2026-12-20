// Ljudspår + undertexter för en branschvideo, med ElevenLabs TTS (inte samtal).
// Kör: ELEVENLABS_API_KEY=… node scripts/tts.mjs tandvard|bemanning
//
// Varje replik genereras med /with-timestamps, snabbas upp 10 % med FFmpeg
// (atempo 1.1, samma som hero-videon) och läggs på sin starttid i ett 18 s
// monospår. Undertexterna räknas från ElevenLabs teckentider, justerade för
// starttiden och tempot. Ut: public/<id>/samtal.mp3 och public/<id>/captions.json.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'

const LISA = 'ycdKCM2Fj0Us7dTwCGoM'
const MODEL = 'eleven_v4_turbo'
const TEMPO = 1.1

// Repliker och starttider (s). Rösterna för den som ringer används inte av
// någon agent (kontrollerat mot agents.voice_id och ElevenLabs-agenterna).
const STORIES = {
  tandvard: [
    { voice: LISA, at: 3.0, text: 'Tandkliniken, hej! Vad gäller det?' },
    { voice: 'nUyEO72Kt4m7OfaEnvI7', at: 5.35, text: 'Hej, jag behöver avboka min tid i morgon klockan tio.' }, // Signe
  ],
  bemanning: [
    { voice: LISA, at: 3.0, text: 'Bemanningsfirman, hej! Vad gäller det?' },
    { voice: 'DSL3PSQNPbkOavwmnYl1', at: 5.5, text: 'Hej, vi behöver två lagerarbetare i morgon.' }, // Anders
  ],
}

const id = process.argv[2]
const lines = STORIES[id]
if (!lines) throw new Error('Ange tandvard eller bemanning')
const key = process.env.ELEVENLABS_API_KEY
if (!key) throw new Error('ELEVENLABS_API_KEY saknas')

const tmp = `out/tts/${id}`
fs.mkdirSync(tmp, { recursive: true })
fs.mkdirSync(`public/${id}`, { recursive: true })
const ff = (...a) => execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', ...a], { stdio: 'inherit' })

const captions = []
for (const [i, l] of lines.entries()) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${l.voice}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({ text: l.text, model_id: MODEL, language_code: 'sv' }),
  })
  if (!res.ok) throw new Error(`TTS ${res.status}: ${await res.text()}`)
  const j = await res.json()
  fs.writeFileSync(`${tmp}/${i}.raw.mp3`, Buffer.from(j.audio_base64, 'base64'))
  ff('-i', `${tmp}/${i}.raw.mp3`, '-filter:a', `atempo=${TEMPO}`, `${tmp}/${i}.mp3`)

  // Ord från teckentiderna.
  const { characters: ch, character_start_times_seconds: st, character_end_times_seconds: en } = j.alignment
  let word = '', ws = null, we = 0
  const flush = () => {
    if (!word) return
    const s = l.at * 1000 + (ws / TEMPO) * 1000, e = l.at * 1000 + (we / TEMPO) * 1000
    captions.push({ text: (captions.length && !captions.at(-1).last ? ' ' : (captions.length ? ' ' : '')) + word, startMs: Math.round(s), endMs: Math.round(e), timestampMs: Math.round((s + e) / 2), confidence: 1 })
    word = ''; ws = null
  }
  for (let k = 0; k < ch.length; k++) {
    if (ch[k] === ' ') { flush(); continue }
    if (ws === null) ws = st[k]
    word += ch[k]; we = en[k]
  }
  flush()
  console.log(`${id} replik ${i + 1}: ${((we / TEMPO)).toFixed(2)} s, slutar ${(l.at + we / TEMPO).toFixed(2)} s`)
}
// Första ordet i varje replik utan inledande mellanslag (Bubble trimmar ändå).
fs.writeFileSync(`public/${id}/captions.json`, JSON.stringify(captions, null, 1))

// 18 s tyst bas + replikerna på sina tider.
const inputs = lines.flatMap((_, i) => ['-i', `${tmp}/${i}.mp3`])
const delays = lines.map((l, i) => `[${i + 1}:a]adelay=delays=${Math.round(l.at * 1000)}:all=1[a${i}]`).join(';')
const mix = `[0:a]${lines.map((_, i) => `[a${i}]`).join('')}amix=inputs=${lines.length + 1}:duration=first:normalize=0[out]`
ff('-f', 'lavfi', '-t', '18', '-i', 'anullsrc=r=44100:cl=mono', ...inputs, '-filter_complex', `${delays};${mix}`, '-map', '[out]', '-ac', '1', '-b:a', '96k', `public/${id}/samtal.mp3`)
console.log(`public/${id}/samtal.mp3 + captions.json klara`)
