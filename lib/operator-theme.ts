// Färgtema för mina egna sidor (dashboard-gruppen och inloggningen).
// Kundvyn använder inte det här. Alla kontraster är kontrollerade mot WCAG AA.

export type OperatorThemeName = 'light' | 'dark'

export const OPERATOR_THEMES: Record<OperatorThemeName, Record<string, string>> = {
  // A. Ljust och lugnt.
  light: {
    '--ink': '#faf8f4', '--cream': '#17151c', '--slate': '#55505e',
    '--line': 'rgba(23,21,28,0.14)', '--surface': '#ffffff',
    '--accent': '#6d28d9', '--accent-soft': '#ede9fe', '--accent-text': '#6d28d9',
    '--ok': '#15803d', '--ok-soft': '#f0fdf4', '--ok-line': '#bbf7d0',
    '--bad': '#b91c1c', '--bad-soft': '#fef2f2', '--bad-line': '#fecaca',
  },
  // B. Mörkt och skarpt.
  dark: {
    '--ink': '#0E1A2B', '--cream': '#F4F1EA', '--slate': '#A9B6C6',
    '--line': 'rgba(244,241,234,0.16)', '--surface': 'rgba(244,241,234,0.04)',
    '--accent': '#6d28d9', '--accent-soft': 'rgba(183,156,255,0.16)', '--accent-text': '#B79CFF',
    '--ok': '#86efac', '--ok-soft': 'rgba(134,239,172,0.10)', '--ok-line': 'rgba(134,239,172,0.30)',
    '--bad': '#fca5a5', '--bad-soft': 'rgba(252,165,165,0.10)', '--bad-line': 'rgba(252,165,165,0.35)',
  },
}

export const OPERATOR_THEME: OperatorThemeName = 'dark'
