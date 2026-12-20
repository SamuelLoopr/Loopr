/** @type {import('next').NextConfig} */
const nextConfig = {
  // Röstproverna läses från disk av en skyddad route och måste följa med i bygget.
  outputFileTracingIncludes: {
    '/api/admin/rostprov/[id]': ['./private/rostprov/*.mp3'],
  },
  // Äldre sidor med tidigare erbjudande (recensioner, AI-byrå, gamla priser)
  // skickas permanent (301) till startsidan.
  async redirects() {
    return [
      ...['/om-loopr', '/varfor-loopr', '/om-grundaren', '/byra', '/uppgradera'].map(source => ({
        source,
        destination: '/',
        statusCode: 301,
      })),
      // De gamla branschsidorna ersätts av egna sidor.
      { source: '/bransch/tandlakare', destination: '/tandvard', statusCode: 301 },
      { source: '/bransch/bemanning', destination: '/bemanning', statusCode: 301 },
    ]
  },
}
module.exports = nextConfig
