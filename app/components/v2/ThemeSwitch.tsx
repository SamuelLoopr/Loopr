'use client'

import { useEffect, useState } from 'react'
import s from './v2.module.css'

// Växel mellan variant A (ljus bas, mörk hero/demo) och B (helmörk).
// Syns bara utanför produktion; i produktion gäller den variant som väljs.
export const THEME_SCRIPT = `(function(){try{var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){}})()`

export function ThemeSwitch() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  }, [])
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') return null
  function pick(t: 'light' | 'dark') {
    document.documentElement.dataset.theme = t
    const u = new URL(location.href)
    u.searchParams.set('theme', t)
    history.replaceState(null, '', u)
    setTheme(t)
  }
  return (
    <div className={s.themeSwitch} role="group" aria-label="Välj variant (syns bara i preview)">
      <button type="button" aria-pressed={theme === 'light'} onClick={() => pick('light')}>A · ljus</button>
      <button type="button" aria-pressed={theme === 'dark'} onClick={() => pick('dark')}>B · mörk</button>
    </div>
  )
}
