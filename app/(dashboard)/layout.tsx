import Sidebar from '../components/Sidebar'
import { OPERATOR_THEME, OPERATOR_THEMES } from '@/lib/operator-theme'

// Temat sätts här som CSS-variabler och gäller bara mina sidor.
// Kundvyn ligger utanför den här layouten.
export default function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-col md:flex-row h-screen overflow-hidden"
      style={{ ...OPERATOR_THEMES[OPERATOR_THEME], backgroundColor: 'var(--ink)', color: 'var(--cream)' } as React.CSSProperties}
    >
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-4 py-5 md:p-8">
        {children}
      </main>
    </div>
  )
}
