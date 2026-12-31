import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const washArea = 'absolute -inset-x-4 -inset-y-6 sm:-inset-x-6 sm:rounded-2xl'

/**
 * Whole-card link. The wash behind the text fades and grows in on hover
 * (the parent needs the `group` class). Accepts internal and external URLs.
 */
export function CardLink({ href, children }: { href: string; children: ReactNode }) {
  const inner = (
    <>
      <span className={`${washArea} z-30`} />
      <span className="relative z-20">{children}</span>
    </>
  )
  return (
    <>
      <span className={`${washArea} z-0 scale-95 bg-page/50 opacity-0 transition group-hover:scale-100 group-hover:opacity-100 dark:bg-zinc-800/50`} />
      {href.startsWith('/') ? (
        <Link to={href}>{inner}</Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
      )}
    </>
  )
}

export const cardTitle = 'text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100'
export const cardText = 'relative z-10 mt-2 text-sm text-zinc-600 dark:text-zinc-400'
