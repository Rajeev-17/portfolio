import { useLayoutEffect, type RefObject } from 'react'

const clamp = (n: number, a: number, b: number) => Math.min(Math.max(n, Math.min(a, b)), Math.max(a, b))

interface Refs {
  root: RefObject<HTMLDivElement | null>
  bar: RefObject<HTMLDivElement | null>
  avatarSpace: RefObject<HTMLDivElement | null>
  isHome: boolean
}

/** Turns the scroll position into the CSS variables the header is laid out with. */
export function useHeaderScroll({ root, bar, avatarSpace, isHome }: Refs) {
  useLayoutEffect(() => {
    const style = root.current?.style
    if (!style) return
    const downDelay = avatarSpace.current?.offsetTop ?? 0
    const upDelay = 64
    let first = true

    const set = (name: string, value: string) => style.setProperty(name, value)
    const unset = (name: string) => style.removeProperty(name)

    function placeBar() {
      if (!bar.current) return
      const { top, height } = bar.current.getBoundingClientRect()
      const scrollY = clamp(window.scrollY, 0, document.body.scrollHeight - window.innerHeight)

      if (first) set('--header-position', 'sticky')
      set('--content-offset', `${downDelay}px`)

      if (first || scrollY < downDelay) {
        set('--header-height', `${downDelay + height}px`)
        set('--header-mb', `${-downDelay}px`)
      } else if (top + height < -upDelay) {
        // Scrolled well past: park the bar just above the viewport, ready to return.
        const parked = Math.max(height, scrollY - upDelay)
        set('--header-height', `${parked}px`)
        set('--header-mb', `${height - parked}px`)
      } else if (top === 0) {
        set('--header-height', `${scrollY + height}px`)
        set('--header-mb', `${-scrollY}px`)
      }

      if (top === 0 && scrollY > 0 && scrollY >= downDelay) {
        set('--header-inner-position', 'fixed')
        unset('--header-top')
        unset('--avatar-top')
      } else {
        unset('--header-inner-position')
        set('--header-top', '0px')
        set('--avatar-top', '0px')
      }
    }

    function placeAvatar() {
      if (!isHome || !downDelay) return
      const smallScale = 36 / 64
      const smallX = 2 / 16
      const remaining = downDelay - window.scrollY
      const scale = clamp((remaining * (1 - smallScale)) / downDelay + smallScale, 1, smallScale)
      const x = clamp((remaining * (0 - smallX)) / downDelay + smallX, 0, smallX)
      set('--avatar-image-transform', `translate3d(${x}rem, 0, 0) scale(${scale})`)
      const ringScale = scale / smallScale
      set('--avatar-border-transform', `translate3d(${(x - smallX) * ringScale}rem, 0, 0) scale(${ringScale})`)
      set('--avatar-border-opacity', scale === smallScale ? '1' : '0')
    }

    function update() {
      placeBar()
      placeAvatar()
      first = false
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [root, bar, avatarSpace, isHome])
}
