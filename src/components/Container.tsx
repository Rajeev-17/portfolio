import type { ReactNode } from 'react'

/** The two nested gutters every row of the site sits in. */
export function Container({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`sm:px-8 ${className}`}>
      <div className="mx-auto w-full max-w-7xl lg:px-8">
        <div className="relative px-4 sm:px-8 lg:px-12">
          <div className="enter-group mx-auto max-w-2xl lg:max-w-5xl">{children}</div>
        </div>
      </div>
    </div>
  )
}
