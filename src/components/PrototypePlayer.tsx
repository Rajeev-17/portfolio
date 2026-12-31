import { useEffect, useRef, useState } from 'react'
import { scenes } from '../animations/scenes'
import type { Prototype } from '../data/types'
import { PlayIcon, ReplayIcon } from './Icons'

/** Click to play: a YouTube recording if there is one, otherwise the built-in scene. */
export function PrototypePlayer({ prototype }: { prototype: Prototype }) {
  const { title, youtubeId } = prototype
  const scene = scenes[prototype.scene]
  const svg = useRef<SVGSVGElement>(null)
  const timeline = useRef<gsap.core.Timeline>(null)
  const [state, setState] = useState<'poster' | 'playing' | 'done'>('poster')

  useEffect(() => () => { timeline.current?.kill() }, [])

  const play = () => {
    setState('playing')
    if (youtubeId) return
    timeline.current?.kill()
    timeline.current = scene.play(svg.current!).eventCallback('onComplete', () => setState('done'))
  }

  const Icon = state === 'done' ? ReplayIcon : PlayIcon
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-page ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10">
      {youtubeId && state === 'playing' ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={play} disabled={state === 'playing'} aria-label={`${state === 'done' ? 'Replay' : 'Play'} ${title}`} className="group absolute inset-0 block h-full w-full">
          {youtubeId ? (
            <img src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full scale-[1.045] object-cover" />
          ) : (
            <svg ref={svg} viewBox="0 0 320 180" aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ background: scene.background }}>{scene.art}</svg>
          )}
          <span className={`absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-black/60 ${state === 'playing' ? 'scale-90 opacity-0' : ''}`}>
            <Icon className={`h-5 w-5 ${state === 'done' ? '' : 'ml-0.5 fill-current'}`} />
          </span>
        </button>
      )}
    </div>
  )
}
