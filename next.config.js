/** @type {import('next').NextConfig} */
const nextConfig = {
  // Röstproverna läses från disk av en skyddad route och måste följa med i bygget.
  outputFileTracingIncludes: {
    '/api/admin/rostprov/[id]': ['./private/rostprov/*.mp3'],
  },
}
module.exports = nextConfig
