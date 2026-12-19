import type { Caption } from '@remotion/captions'
import { LINES } from './script'
import generated from '../public/captions.json'

// Placeholder tills det riktiga samtalet finns: orden fördelas jämnt över
// varje replik. `npm run captions` skriver public/captions.json från
// public/samtal.mp3 med whisper.cpp, och då används de tiderna i stället.
function placeholder(): Caption[] {
  return LINES.flatMap(l => {
    const words = l.text.split(' ')
    const step = ((l.to - l.from) * 1000) / words.length
    return words.map((w, i) => ({
      text: (i === 0 ? '' : ' ') + w,
      startMs: l.from * 1000 + i * step,
      endMs: l.from * 1000 + (i + 1) * step,
      timestampMs: l.from * 1000 + (i + 0.5) * step,
      confidence: 1,
    }))
  })
}

export const CAPTIONS: Caption[] = (generated as Caption[]).length ? (generated as Caption[]) : placeholder()
