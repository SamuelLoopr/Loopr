import Link from 'next/link'

export const metadata = { title: 'Sidan finns inte – Loopr', robots: { index: false } }

export default function NotFound() {
  return (
    <main style={{ maxWidth: 560, margin: '0 auto', padding: '96px 20px', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: 32, margin: '0 0 12px' }}>Sidan finns inte</h1>
      <p style={{ color: '#555', margin: '0 0 24px' }}>Länken kan vara gammal eller felstavad.</p>
      <Link href="/" style={{ color: '#7c3aed', fontWeight: 600 }}>Till startsidan</Link>
    </main>
  )
}
