// Hämtar en besökares webbsida åt demot "Testa med din egen hemsida" utan att
// servern kan luras att anropa interna adresser (SSRF).
//
// Skydden:
// - bara http/https, port 80/443, inga användarnamn/lösenord i URL:en
// - varje DNS-uppslag kontrolleras vid själva anslutningen (lookup-hooken), så
//   att ett namn inte kan peka om till en intern adress mellan kontroll och
//   anslutning (DNS rebinding)
// - privata, interna, loopback-, länklokala och reserverade adresser nekas
//   för både IPv4 och IPv6, även IPv4 inbäddat i IPv6
// - högst 2 omdirigeringar, och varje ny adress kontrolleras på samma sätt
// - total tidsgräns 5 s per sida och högst MAX_BYTES per svar
// - bara text/html och text/plain läses
import http from 'node:http'
import https from 'node:https'
import dns from 'node:dns'
import net from 'node:net'

export const FETCH_TIMEOUT_MS = 5000
export const MAX_BYTES = 600_000
export const MAX_REDIRECTS = 2

export class SafeFetchError extends Error {}

function ipv4ToInt(ip: string): number {
  return ip.split('.').reduce((n, p) => (n << 8) + Number(p), 0) >>> 0
}

const V4_BLOCKED: [string, number][] = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24],
  ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]

function blockedV4(ip: string): boolean {
  const n = ipv4ToInt(ip)
  return V4_BLOCKED.some(([base, bits]) => {
    const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0
    return (n & mask) === (ipv4ToInt(base) & mask)
  })
}

function expandV6(ip: string): number[] | null {
  let s = ip.toLowerCase().split('%')[0]
  // IPv4 i slutet (::ffff:1.2.3.4) skrivs om till två hextet.
  const v4 = s.match(/(\d+\.\d+\.\d+\.\d+)$/)
  if (v4) {
    const n = ipv4ToInt(v4[1])
    s = s.slice(0, -v4[1].length) + ((n >>> 16).toString(16)) + ':' + ((n & 0xffff).toString(16))
  }
  const [head, tail] = s.split('::')
  const h = head ? head.split(':') : []
  const t = tail !== undefined ? (tail ? tail.split(':') : []) : []
  if (tail === undefined && h.length !== 8) return null
  const fill = 8 - h.length - t.length
  if (fill < 0) return null
  const parts = [...h, ...Array(tail !== undefined ? fill : 0).fill('0'), ...t].map(x => parseInt(x || '0', 16))
  return parts.length === 8 && parts.every(x => x >= 0 && x <= 0xffff) ? parts : null
}

function blockedV6(ip: string): boolean {
  const p = expandV6(ip)
  if (!p) return true
  const allZeroPrefix = (k: number) => p.slice(0, k).every(x => x === 0)
  if (allZeroPrefix(8)) return true // ::
  if (allZeroPrefix(7) && p[7] === 1) return true // ::1
  // IPv4-mappad (::ffff:a.b.c.d), IPv4-kompatibel (::a.b.c.d) och NAT64 (64:ff9b::/96)
  const embedded = (p[6] << 16 >>> 0) + p[7]
  const v4 = `${embedded >>> 24}.${(embedded >>> 16) & 255}.${(embedded >>> 8) & 255}.${embedded & 255}`
  if (allZeroPrefix(5) && (p[5] === 0xffff || p[5] === 0)) return blockedV4(v4)
  if (p[0] === 0x64 && p[1] === 0xff9b) return blockedV4(v4)
  if ((p[0] & 0xfe00) === 0xfc00) return true // fc00::/7 unik lokal
  if ((p[0] & 0xffc0) === 0xfe80) return true // fe80::/10 länklokal
  if ((p[0] & 0xff00) === 0xff00) return true // multicast
  if (p[0] === 0x2001 && p[1] === 0x0db8) return true // dokumentation
  if (p[0] === 0x2002) return blockedV4(`${p[1] >>> 8}.${p[1] & 255}.${p[2] >>> 8}.${p[2] & 255}`) // 6to4
  return false
}

export function isBlockedAddress(ip: string): boolean {
  const fam = net.isIP(ip)
  if (fam === 4) return blockedV4(ip)
  if (fam === 6) return blockedV6(ip)
  return true
}

const BLOCKED_HOSTS = /(^|\.)(localhost|local|internal|intranet|lan|home|corp|localdomain|home\.arpa)$/i

/** Kontrollerar en URL innan den hämtas. Kastar SafeFetchError om den inte får hämtas. */
export function checkUrl(raw: string): URL {
  let u: URL
  try {
    u = new URL(raw)
  } catch {
    throw new SafeFetchError('Ogiltig adress')
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new SafeFetchError('Bara http och https')
  if (u.username || u.password) throw new SafeFetchError('Ogiltig adress')
  if (u.port && u.port !== '80' && u.port !== '443') throw new SafeFetchError('Ogiltig port')
  const host = u.hostname.replace(/^\[|\]$/g, '')
  if (!host || BLOCKED_HOSTS.test(host) || !host.includes('.') && !net.isIP(host)) throw new SafeFetchError('Ogiltig adress')
  if (net.isIP(host) && isBlockedAddress(host)) throw new SafeFetchError('Adressen är inte tillåten')
  return u
}

// Körs vid varje anslutning: slår upp namnet och vägrar om NÅGON adress är intern.
const guardedLookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (err, addresses) => {
    if (err) return (callback as (e: Error | null, a: string, f: number) => void)(err, '', 0)
    const list = addresses as dns.LookupAddress[]
    if (!list.length || list.some(a => isBlockedAddress(a.address))) {
      return (callback as (e: Error | null, a: string, f: number) => void)(new SafeFetchError('Adressen är inte tillåten'), '', 0)
    }
    if ((options as dns.LookupOptions).all) return (callback as unknown as (e: null, a: dns.LookupAddress[]) => void)(null, list)
    ;(callback as (e: null, a: string, f: number) => void)(null, list[0].address, list[0].family)
  })
}

export interface FetchedPage {
  url: string
  html: string
}

function requestOnce(u: URL, signal: AbortSignal): Promise<{ status: number; location?: string; type: string; body: string }> {
  return new Promise((resolve, reject) => {
    const mod = u.protocol === 'https:' ? https : http
    const req = mod.request(
      u,
      {
        method: 'GET',
        lookup: guardedLookup,
        signal,
        headers: {
          'user-agent': 'LooprDemo/1.0 (+https://www.tryloopr.se)',
          accept: 'text/html,text/plain;q=0.9',
          'accept-language': 'sv,en;q=0.5',
        },
      },
      res => {
        const status = res.statusCode || 0
        const type = String(res.headers['content-type'] || '')
        if (status >= 300 && status < 400) {
          res.resume()
          return resolve({ status, location: res.headers.location, type, body: '' })
        }
        if (!/text\/html|text\/plain|application\/xhtml/i.test(type)) {
          res.destroy()
          return reject(new SafeFetchError('Sidan är inte en webbsida'))
        }
        const declared = Number(res.headers['content-length'] || 0)
        if (declared > MAX_BYTES) {
          res.destroy()
          return reject(new SafeFetchError('Sidan är för stor'))
        }
        let size = 0
        const chunks: Buffer[] = []
        res.on('data', (c: Buffer) => {
          size += c.length
          if (size > MAX_BYTES) {
            // Läs det vi har; resten behövs inte för att förstå företaget.
            res.destroy()
            resolve({ status, type, body: Buffer.concat(chunks).toString('utf8') })
            return
          }
          chunks.push(c)
        })
        res.on('end', () => resolve({ status, type, body: Buffer.concat(chunks).toString('utf8') }))
        res.on('error', reject)
      },
    )
    req.on('error', reject)
    req.end()
  })
}

/** Hämtar en sida med alla skydd ovan. */
export async function safeFetchPage(raw: string): Promise<FetchedPage> {
  let u = checkUrl(raw)
  const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS)
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    let r
    try {
      r = await requestOnce(u, signal)
    } catch (e) {
      if (e instanceof SafeFetchError) throw e
      throw new SafeFetchError(signal.aborted ? 'Sidan svarade inte inom 5 sekunder' : 'Kunde inte hämta sidan')
    }
    if (r.location) {
      if (hop === MAX_REDIRECTS) throw new SafeFetchError('För många omdirigeringar')
      u = checkUrl(new URL(r.location, u).toString())
      continue
    }
    if (r.status >= 400) throw new SafeFetchError(`Sidan svarade med fel (${r.status})`)
    return { url: u.toString(), html: r.body }
  }
  throw new SafeFetchError('För många omdirigeringar')
}
