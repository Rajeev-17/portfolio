import { useTheme } from '../hooks/useTheme'
import { MoonIcon, SunIcon } from './Icons'

export function ThemeToggle() {
  const { dark, toggle } = useTheme()
  return (
    <button
      type="button"
      aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      onClick={toggle}
      className="group rounded-full bg-white/70 px-3 py-2 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-[8px] transition-all duration-300 hover:bg-white/80 dark:bg-zinc-900/90 dark:ring-white/10 dark:hover:bg-zinc-900/95"
    >
      <SunIcon className="h-6 w-6 fill-link/10 stroke-link transition group-hover:fill-link/20 dark:hidden" />
      <MoonIcon className="hidden h-6 w-6 fill-link/10 stroke-link transition group-hover:fill-link/20 dark:block" />
    </button>
  )
}
