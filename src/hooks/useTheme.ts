import { useEffect, useState } from 'react'

const system = () => window.matchMedia('(prefers-color-scheme: dark)')

function apply(dark: boolean) {
  const root = document.documentElement
  // Switch every colour at once instead of letting each element fade on its own.
  const freeze = document.createElement('style')
  freeze.textContent = '*,*::before,*::after{transition:none!important}'
  document.head.append(freeze)
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  void getComputedStyle(document.body).color
  setTimeout(() => freeze.remove(), 1)
}

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  // Follow the system until the visitor picks the other theme.
  useEffect(() => {
    const media = system()
    const follow = () => { localStorage.removeItem('theme'); setDark(media.matches); apply(media.matches) }
    media.addEventListener('change', follow)
    return () => media.removeEventListener('change', follow)
  }, [])

  const toggle = () => {
    const next = !dark
    if (next === system().matches) localStorage.removeItem('theme')
    else localStorage.setItem('theme', next ? 'dark' : 'light')
    setDark(next)
    apply(next)
  }
  return { dark, toggle }
}
