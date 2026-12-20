// Undertexter ord för ord från public/samtal.mp3 med whisper.cpp.
// OBS: på det TTS-genererade spåret (20 dec) gav whisper ordfragment och fel
// tider (allt flyttat till 0 s). captions.json byggs då i stället från
// ElevenLabs tidsstämplar. Använd detta skript för en riktig inspelning.
// Laddar ned whisper.cpp och språkmodellen första gången (ca 1,5 GB för "medium").
// Kör: npm run captions
import path from 'node:path'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { installWhisperCpp, downloadWhisperModel, transcribe, toCaptions } from '@remotion/install-whisper-cpp'

const root = path.resolve(import.meta.dirname, '..')
const whisperPath = path.join(root, '.whisper')
const model = 'medium'
const input = path.join(root, 'public', 'samtal.mp3')
const wav = path.join(whisperPath, 'samtal-16k.wav')

await installWhisperCpp({ to: whisperPath, version: '1.7.6' })
await downloadWhisperModel({ model, folder: whisperPath })

// whisper.cpp vill ha 16 kHz mono WAV.
execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-i', input, '-ar', '16000', '-ac', '1', wav], { stdio: 'inherit' })

const output = await transcribe({ inputPath: wav, whisperPath, whisperCppVersion: '1.7.6', model, tokenLevelTimestamps: true, language: 'sv' })
const { captions } = toCaptions({ whisperCppOutput: output })
fs.writeFileSync(path.join(root, 'public', 'captions.json'), JSON.stringify(captions, null, 2))
console.log(`${captions.length} ord. Kontrollera repliktiderna i src/script.ts.`)
