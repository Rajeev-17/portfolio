import { useEffect, useRef } from 'react'
import { library, usesPage } from '../data/portfolio'

/** The 3D stack is decoration; the list below it is what screen readers and keyboards use. */
export function Library() {
  const section = useRef<HTMLDivElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    let unmount = () => {}
    // three.js is only downloaded when this page is opened.
    import('../animations/bookStack')
      .then(({ mountBookStack }) => {
        if (!cancelled) unmount = mountBookStack(section.current!, host.current!, card.current!, library)
      })
      .catch((error) => console.warn('3D library unavailable.', error))
    return () => { cancelled = true; unmount() }
  }, [])

  return (
    <section aria-labelledby="library" className="flex flex-col">
      <h2 id="library" className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{usesPage.libraryTitle}</h2>
      <p className="mt-8 text-sm text-zinc-600 dark:text-zinc-400">{usesPage.libraryIntro}</p>
      <ul className="sr-only text-sm text-zinc-600 focus-within:not-sr-only focus-within:mt-6 dark:text-zinc-400">
        {library.map((book) => (
          <li key={book.title}><a href={book.url} target="_blank" rel="noopener noreferrer">{book.title} ({book.author})</a></li>
        ))}
      </ul>
      <div ref={section} aria-hidden="true" className="relative mt-10 h-[150lvh] lg:h-auto lg:flex-1">
        <div className="sticky top-0 h-[100lvh] w-full">
          <div ref={host} className="h-full w-full" />
          <div ref={card} className="pointer-events-none absolute top-0 left-0 w-32 opacity-0 transition-opacity duration-150">
            <div data-cover className="flex aspect-[2/3] w-full items-center rounded-xs p-3 text-lg leading-6 font-bold break-words shadow-lg ring-1 ring-zinc-900/10">
              <span data-title className="w-full" />
            </div>
            <p data-title className="mt-2 text-xs font-semibold text-zinc-800 dark:text-zinc-100" />
            <p data-author className="text-xs text-zinc-500 dark:text-zinc-400" />
          </div>
        </div>
      </div>
    </section>
  )
}
