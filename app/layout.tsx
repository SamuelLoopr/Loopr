import type { Metadata } from 'next'
import './globals.css'
import SiteBackground from './components/SiteBackground'

export const metadata: Metadata = {
  title: 'Loopr – digital receptionist för små företag',
  description: 'Digital receptionist som svarar på missade samtal åt små företag i Sverige.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      {/* No inline style here — see the `body` rule in globals.css. */}
      <body>
        {/* Animated background — fixed, behind everything */}
        <SiteBackground />

        {/* All page content sits above the background */}
        <div style={{ position: 'relative', zIndex: 10, minHeight: '100vh' }}>
          {children}
        </div>
      </body>
    </html>
  )
}
