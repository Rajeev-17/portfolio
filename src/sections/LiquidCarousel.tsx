import { useEffect, useRef, useState } from 'react'
import { mountLiquidCarousel } from '../animations/liquidCarousel'

const tilt = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

/** Shows a plain, tilted photo row until WebGL is ready, or for reduced motion. */
export function LiquidCarousel({ images, start }: { images: string[]; start: number }) {
  const host = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const plain = row.current!
    if (!window.matchMedia('(min-width: 640px)').matches) {
      plain.scrollLeft = (plain.children[start] as HTMLElement).offsetLeft - 16
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return mountLiquidCarousel(host.current!, canvas.current!, [...plain.querySelectorAll('img')], start, setLive)
  }, [start])

  return (
    <div
      ref={host}
      tabIndex={live ? 0 : undefined}
      role="group"
      aria-label="Photos. Drag, or use the left and right arrow keys."
      className={`relative mt-16 sm:mt-20 ${live ? 'cursor-grab touch-pan-y select-none' : ''}`}
    >
      <div ref={row} className={`-my-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:snap-none sm:justify-center sm:gap-8 sm:overflow-hidden sm:px-0 [&::-webkit-scrollbar]:hidden ${live ? 'invisible' : ''}`}>
        {images.map((src, i) => (
          <div key={src} className={`group relative aspect-[9/10] w-44 flex-none snap-start overflow-hidden rounded-xl bg-page sm:w-72 sm:rounded-2xl dark:bg-zinc-800 ${tilt[i % tilt.length]}`}>
            <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:grayscale-0" />
          </div>
        ))}
      </div>
      <canvas ref={canvas} aria-hidden="true" className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${live ? '' : 'hidden'}`} />
    </div>
  )
}
