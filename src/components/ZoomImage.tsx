import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const EASE = 'cubic-bezier(0.2, 0, 0, 1)'
const DURATION = 320

interface Box { left: number; top: number; width: number; height: number }

function fitted(aspect: number): Box {
  let width = window.innerWidth - 48
  let height = width / aspect
  if (height > window.innerHeight - 48) {
    height = window.innerHeight - 48
    width = height * aspect
  }
  return { left: (window.innerWidth - width) / 2, top: (window.innerHeight - height) / 2, width, height }
}
const place = (node: HTMLElement, { left, top, width, height }: Box) =>
  Object.assign(node.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` })

/** Grows the image from its place on the page to full screen, and back again. */
export function ZoomImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const [open, setOpen] = useState(false)
  const origin = useRef<HTMLButtonElement>(null)
  const veil = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const dialog = useRef<HTMLDivElement>(null)
  const closing = useRef(false)

  const close = useCallback(() => {
    if (closing.current || !image.current || !veil.current || !origin.current) return
    closing.current = true
    place(image.current, origin.current.getBoundingClientRect())
    veil.current.style.opacity = '0'
    setTimeout(() => { setOpen(false); origin.current?.focus({ preventScroll: true }) }, DURATION)
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    closing.current = false
    const picture = image.current!
    const shade = veil.current!
    const aspect = width / height
    place(picture, origin.current!.getBoundingClientRect())
    void picture.offsetWidth // commit the starting box before animating
    picture.style.transition = ['left', 'top', 'width', 'height'].map((p) => `${p} ${DURATION}ms ${EASE}`).join()
    shade.style.transition = `opacity ${DURATION}ms ${EASE}`
    shade.style.opacity = '1'
    place(picture, fitted(aspect))
    dialog.current!.focus({ preventScroll: true })
    document.body.style.overflow = 'hidden'
    const refit = () => { if (!closing.current) place(picture, fitted(aspect)) }
    window.addEventListener('resize', refit)
    return () => {
      window.removeEventListener('resize', refit)
      document.body.style.overflow = ''
    }
  }, [open, width, height])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'Tab') event.preventDefault() // nothing else to focus in here
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  return (
    <>
      <button ref={origin} type="button" onClick={() => setOpen(true)} aria-label={`Enlarge ${alt}`} className="block w-full !cursor-zoom-in overflow-hidden rounded-2xl bg-page dark:bg-zinc-800">
        <img src={src} alt={alt} width={width} height={height} className={`block h-auto w-full ${open ? 'invisible' : ''}`} />
      </button>
      {open && createPortal(
        <div ref={dialog} role="dialog" aria-modal="true" aria-label={alt} tabIndex={-1} onClick={close} className="fixed inset-0 z-50 cursor-zoom-out outline-none">
          <div ref={veil} aria-hidden="true" className="absolute inset-0 bg-white/50 opacity-0 backdrop-blur-xl dark:bg-black/50" />
          <img ref={image} src={src} alt="" draggable={false} className="absolute max-w-none rounded-2xl select-none" />
        </div>,
        document.body,
      )}
    </>
  )
}
