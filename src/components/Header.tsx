import { useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation, profile } from '../data/portfolio'
import { useHeaderScroll } from '../hooks/useHeaderScroll'
import { Container } from './Container'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

function Avatar({ large = false, className = '', style }: { large?: boolean; className?: string; style?: React.CSSProperties }) {
  return (
    <Link to="/" aria-label="Home" className={`pointer-events-auto block ${className}`} style={style}>
      <img src={profile.avatar} alt="" width={512} height={512} className={`rounded-full bg-zinc-100 object-cover ${large ? 'h-16 w-16' : 'h-9 w-9'}`} />
    </Link>
  )
}

const avatarRing = 'h-10 w-10 rounded-full bg-white/90 p-0.5 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur-sm dark:bg-zinc-800/90 dark:ring-white/10'

function DesktopNav() {
  return (
    <nav aria-label="Main" className="pointer-events-auto hidden md:block">
      <ul className="flex rounded-full bg-white/70 px-3 text-sm font-medium shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-[8px] transition-all duration-300 hover:bg-white/80 dark:bg-zinc-900/50 dark:ring-white/10">
        {navigation.map(({ label, to }) => (
          <li key={to}>
            {/* `end` matches the reference: detail pages highlight nothing. */}
            <NavLink to={to} end className={({ isActive }) => `relative block px-3 py-2 transition ${isActive ? 'text-black dark:text-white' : 'text-black/50 hover:text-black dark:text-white/70 dark:hover:text-white'}`}>
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && <span className="absolute inset-x-1 -bottom-px h-px bg-linear-to-r from-black/0 via-black/20 to-black/0 dark:from-white/0 dark:via-white/40 dark:to-white/0" />}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * On the home page a large avatar shrinks into the corner as you scroll.
 * Everywhere, the bar slides away on the way down and returns on the way up.
 * All movement is driven by CSS variables set in useHeaderScroll.
 */
export function Header() {
  const isHome = useLocation().pathname === '/'
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const avatarSpace = useRef<HTMLDivElement>(null)
  useHeaderScroll({ root, bar, avatarSpace, isHome })

  return (
    <div ref={root} className="contents">
      <header className="pointer-events-none relative z-50 flex flex-none flex-col" style={{ height: 'var(--header-height)', marginBottom: 'var(--header-mb)' }}>
        {isHome && (
          <>
            <div ref={avatarSpace} className="order-last mt-[3.25rem]" />
            <div className="top-0 order-last -mb-3 pt-3" style={{ position: 'var(--header-position)' as 'sticky' }}>
              <Container>
                <div className="top-[var(--avatar-top,0.75rem)] w-full" style={{ position: 'var(--header-inner-position)' as 'fixed' }}>
                  <div className="relative">
                    <div className={`absolute top-3 left-0 origin-left transition-opacity ${avatarRing}`} style={{ opacity: 'var(--avatar-border-opacity, 0)', transform: 'var(--avatar-border-transform)' }} />
                    <Avatar large className="h-16 w-16 origin-left" style={{ transform: 'var(--avatar-image-transform)' }} />
                  </div>
                </div>
              </Container>
            </div>
          </>
        )}
        <div ref={bar} className="top-0 z-10 h-16 pt-6" style={{ position: 'var(--header-position)' as 'sticky' }}>
          <div className="top-[var(--header-top,1.5rem)] w-full" style={{ position: 'var(--header-inner-position)' as 'fixed' }}>
            <Container>
              <div className="relative flex gap-4">
                <div className="flex flex-1">{!isHome && <div className={avatarRing}><Avatar /></div>}</div>
                <div className="flex flex-1 justify-end md:justify-center">
                  <MobileMenu className="pointer-events-auto md:hidden" />
                  <DesktopNav />
                </div>
                <div className="flex justify-end md:flex-1">
                  <div className="pointer-events-auto"><ThemeToggle /></div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </header>
      {isHome && <div className="flex-none" style={{ height: 'var(--content-offset)' }} />}
    </div>
  )
}
