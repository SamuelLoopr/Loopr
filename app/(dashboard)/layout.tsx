import Sidebar from '../components/Sidebar'

// --slate skrivs över här så grå text klarar WCAG AA mot mörk bakgrund.
// Gäller bara mina sidor; kundvyn ligger utanför den här layouten.
export default function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-col md:flex-row h-screen overflow-hidden"
      style={{ ['--slate' as string]: '#A3ADB8', backgroundColor: 'var(--ink)' }}
    >
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-4 py-5 md:p-8">
        {children}
      </main>
    </div>
  )
}
