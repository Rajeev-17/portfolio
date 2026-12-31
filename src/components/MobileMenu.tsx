import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navigation } from '../data/portfolio'
import { ChevronDownIcon, CloseIcon } from './Icons'

const tapFeedback = () => { navigator.vibrate?.(8) }

export function MobileMenu({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  const close = () => { setOpen(false); trigger.current?.focus({ preventScroll: true }) }

  useEffect(() => {
    if (!open) return
    panel.current?.querySelector('button')?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return close()
      if (event.key !== 'Tab' || !panel.current) return
      // Keep Tab inside the open menu.
      const items = [...panel.current.querySelectorAll<HTMLElement>('a, button')]
      const [first, last] = [items[0], items[items.length - 1]]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className={className}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => { tapFeedback(); setOpen(true) }}
        className="group flex items-center rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-black shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-[8px] transition-all duration-300 hover:bg-white/80 dark:bg-zinc-900/90 dark:text-white dark:ring-white/10 dark:hover:bg-zinc-900/95"
      >
        Menu
        <ChevronDownIcon className="ml-3 h-auto w-2 stroke-zinc-500 group-hover:stroke-zinc-700 dark:group-hover:stroke-zinc-400" />
      </button>

      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-50 bg-zinc-800/40 backdrop-blur-sm transition duration-150 dark:bg-black/80 ${open ? 'ease-out' : 'pointer-events-none opacity-0 ease-in'}`}
      />
      <div
        ref={panel}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-x-4 top-8 z-50 origin-top rounded-3xl bg-white/70 p-8 ring-1 ring-zinc-900/5 backdrop-blur-[8px] transition duration-150 dark:bg-zinc-900/90 dark:ring-zinc-800 ${open ? 'ease-out' : 'pointer-events-none scale-95 opacity-0 ease-in'}`}
      >
        <div className="flex flex-row-reverse items-center justify-between">
          <button type="button" aria-label="Close menu" onClick={close} className="-m-1 p-1">
            <CloseIcon className="h-6 w-6 text-zinc-500 dark:text-zinc-400" />
          </button>
          <h2 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Menu</h2>
        </div>
        <nav className="mt-6">
          <ul className="-my-2 text-base">
            {navigation.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => { tapFeedback(); setOpen(false) }}
                  className={({ isActive }) => `-mx-3 block rounded-xl px-3 py-2 transition duration-200 ease-out [-webkit-tap-highlight-color:transparent] active:scale-[0.97] active:bg-zinc-900/[0.06] active:duration-75 dark:active:bg-white/10 ${isActive ? 'bg-zinc-900/[0.04] font-medium text-black dark:bg-white/[0.06] dark:text-white' : 'text-black/50 hover:text-black dark:text-white/70 dark:hover:text-white'}`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
