// Räknar ord i den renderade texten på SEO-sidorna.
// Kör mot en server som är igång: node scripts/seo-ordrakning.mjs http://localhost:3001
// Räknar bara <main>, utan script, style, header och footer. Varnar under 650 ord.
const base = (process.argv[2] || 'http://localhost:3001').replace(/\/$/, '')
const MIN = 650

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(m => new URL(m[1]).pathname)
  .filter(p => p.startsWith('/bransch/') || p.startsWith('/stad/'))

let low = 0
for (const path of paths) {
  const res = await fetch(base + path)
  const html = await res.text()
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0]
  const text = main
    .replace(/<(script|style|header|footer)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
  const words = text.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length
  const flag = res.status !== 200 ? `  STATUS ${res.status}` : words < MIN ? '  UNDER 650' : ''
  if (flag) low++
  console.log(`${String(words).padStart(5)}  ${path}${flag}`)
}
console.log(`\n${paths.length} sidor, ${low} med problem`)
