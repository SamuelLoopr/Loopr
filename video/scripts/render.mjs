// Renderar båda formaten och komprimerar med FFmpeg (Remotions inbyggda).
// Ut: out/hero-{desktop,mobile}.{webm,mp4} + poster .webp (första bilden).
// Kör: npm run render (hero) eller node scripts/render.mjs TandvardDesktop TandvardMobile …
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'

const run = (...args) => execFileSync('npx', args, { stdio: 'inherit' })
const ff = (...args) => run('remotion', 'ffmpeg', '-y', '-loglevel', 'error', ...args)
fs.mkdirSync('out/tmp', { recursive: true })

const only = process.argv.slice(2)
const all = [['HeroDesktop', 'hero-desktop'], ['HeroMobile', 'hero-mobile'], ['TandvardDesktop', 'tandvard-desktop'], ['TandvardMobile', 'tandvard-mobile'], ['BemanningDesktop', 'bemanning-desktop'], ['BemanningMobile', 'bemanning-mobile']]
for (const [id, name] of all.filter(([i]) => only.length ? only.includes(i) : i.startsWith('Hero'))) {
  const master = `out/tmp/${name}-master.mp4`
  run('remotion', 'render', 'src/index.ts', id, master, '--codec=h264', '--crf=12', '--log=error')
  // VP9: två pass, konstant kvalitet. Ljud Opus 48 kbit/s.
  const vp9 = ['-i', master, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '42', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-pix_fmt', 'yuv420p']
  ff(...vp9, '-pass', '1', '-passlogfile', `out/tmp/${name}`, '-an', '-f', 'null', '/dev/null')
  ff(...vp9, '-pass', '2', '-passlogfile', `out/tmp/${name}`, '-c:a', 'libopus', '-b:a', '48k', `out/${name}.webm`)
  // H.264 som reserv för Safari/äldre webbläsare.
  ff('-i', master, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '48k', `out/${name}.mp4`)
  run('remotion', 'still', 'src/index.ts', id, `out/${name}-poster.webp`, '--frame=0', '--image-format=webp', '--log=error')
}
for (const f of fs.readdirSync('out').filter(f => !f.startsWith('tmp')).sort()) {
  console.log(f.padEnd(28), (fs.statSync(`out/${f}`).size / 1024 / 1024).toFixed(2), 'MB')
}
