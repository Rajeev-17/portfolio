import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { home, profile } from '../data/portfolio'

/** Types each greeting, deletes it, moves to the next, and settles on the first. */
export function Greeting() {
  const text = useRef<HTMLSpanElement>(null)
  const timeline = useRef<gsap.core.Timeline>(null)

  useEffect(() => {
    const write = (value: string) => { if (text.current) text.current.textContent = value }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return write(home.greetings[0])
    write('')
    const tl = gsap.timeline()
    for (const greeting of home.greetings) {
      const letters = [...greeting]
      letters.forEach((_, i) => tl.call(write, [letters.slice(0, i + 1).join('')]).to({}, { duration: 0.1 }))
      tl.to({}, { duration: 0.9 })
      for (let i = letters.length; i >= 0; i--) tl.call(write, [letters.slice(0, i).join('')]).to({}, { duration: 0.06 })
      tl.to({}, { duration: 0.3 })
    }
    tl.call(write, [home.greetings[0]])
    timeline.current = tl
    return () => { tl.kill() }
  }, [])

  return (
    <h1
      aria-label={`${home.greetings[0]} I'm ${profile.name}`}
      className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100"
      onMouseEnter={() => timeline.current?.pause()}
      onMouseLeave={() => {
        timeline.current?.kill()
        if (text.current) text.current.textContent = home.greetings[0]
      }}
    >
      <div className="flex h-[1.2em] items-center"><span ref={text} /></div>
      <div className="mt-2">I'm {profile.name}</div>
    </h1>
  )
}
