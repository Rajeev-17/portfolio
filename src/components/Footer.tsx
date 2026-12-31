import { NavLink } from 'react-router-dom'
import { navigation, profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="mt-32 flex-none">
      <div className="sm:px-8">
        <div className="mx-auto w-full max-w-7xl lg:px-8">
          <div className="border-t border-zinc-100 pt-10 pb-16 dark:border-zinc-700/40">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-5xl">
                <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                  <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium">
                    {navigation.slice(1).map(({ label, to }) => (
                      <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => `transition ${isActive ? 'text-black dark:text-white' : 'text-black/50 hover:text-black dark:text-white/70 dark:hover:text-white'}`}
                      >
                        {label}
                      </NavLink>
                    ))}
                  </nav>
                  <div className="text-center text-sm text-zinc-400 sm:text-right dark:text-zinc-500">
                    <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
                    <p className="mt-1 text-xs">{profile.footerNote}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
