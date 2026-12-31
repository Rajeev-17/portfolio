import { cardFragment, cardVertex, lensFragment, lensVertex } from './shaders'

interface Program { handle: WebGLProgram; uniform: (name: string) => WebGLUniformLocation | null; position: number }
interface Photo { texture: WebGLTexture; aspect: number }
interface Layout { dpr: number; stripScale: number; cardW: number; cardH: number; slot: number; width: number; height: number; edge: number; bleed: number; radius: number }
interface Strip { texture: WebGLTexture; buffer: WebGLFramebuffer; width: number; height: number }
interface Drag { id: number; startX: number; from: number; trail: { x: number; time: number }[] }

const CENTRE_SCALE = 1.1
const FOLLOW_SPEED = 6

const mod = (n: number, m: number) => ((n % m) + m) % m

function compile(gl: WebGLRenderingContext, vertex: string, fragment: string): Program {
  const handle = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader error')
    gl.attachShader(handle, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(handle)
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(handle) ?? 'Link error')
  const cache = new Map<string, WebGLUniformLocation | null>()
  const uniform = (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(handle, name))
    return cache.get(name)!
  }
  return { handle, uniform, position: gl.getAttribLocation(handle, 'a_pos') }
}

function makeTexture(gl: WebGLRenderingContext) {
  const texture = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return texture
}

/**
 * Endless photo strip: drag, flick or swipe sideways. The centre card grows and
 * gains colour; both ends melt through a liquid lens. Calls onReady(true) once
 * it is drawing, and onReady(false) if the GPU context is lost.
 */
export function mountLiquidCarousel(host: HTMLElement, canvas: HTMLCanvasElement, images: HTMLImageElement[], start: number, onReady: (ready: boolean) => void) {
  const context = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!context) return () => {}
  const gl: WebGLRenderingContext = context

  let card: Program
  let lens: Program
  try {
    card = compile(gl, cardVertex, cardFragment)
    lens = compile(gl, lensVertex, lensFragment)
  } catch (error) {
    console.warn('Carousel shaders unavailable, showing plain photos.', error)
    return () => {}
  }

  const events = new AbortController()
  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)

  let photos: Photo[] = []
  let layout: Layout | null = null
  let strip: Strip | null = null
  let disposed = false
  let visible = false
  let frame = 0
  let lastTime = 0
  let clock = 0
  let position = start
  let target = start
  let drag: Drag | null = null
  let wheelTimer = 0

  function use(program: Program) {
    gl.useProgram(program.handle)
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.enableVertexAttribArray(program.position)
    gl.vertexAttribPointer(program.position, 2, gl.FLOAT, false, 0, 0)
  }

  function freeStrip() {
    if (!strip) return
    gl.deleteTexture(strip.texture)
    gl.deleteFramebuffer(strip.buffer)
  }

  function resize() {
    const wide = window.matchMedia('(min-width: 640px)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cardW = wide ? 288 : 176
    const cardH = (cardW * 10) / 9
    const slot = cardW + (wide ? 32 : 20)
    // Never wide enough to show the same photo twice at once.
    const width = Math.min(host.clientWidth, slot * photos.length)
    const height = Math.ceil(cardH * CENTRE_SCALE + 24)
    const edge = Math.min(width * 0.2, 280)
    const bleed = Math.round(edge * 1.5)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    canvas.style.top = `${cardH / 2 - height / 2}px`

    const stripScale = Math.min(dpr, gl.getParameter(gl.MAX_TEXTURE_SIZE) / (width + bleed * 2))
    const stripW = Math.floor((width + bleed * 2) * stripScale)
    const stripH = Math.round(height * stripScale)
    freeStrip()
    const texture = makeTexture(gl)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, stripW, stripH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    const buffer = gl.createFramebuffer()!
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
    strip = { texture, buffer, width: stripW, height: stripH }
    layout = { dpr, stripScale, cardW, cardH, slot, width, height, edge, bleed, radius: wide ? 16 : 12 }
  }

  function draw() {
    if (!layout || !strip) return
    const { dpr, stripScale: s, cardW, cardH, slot, width, height, edge, bleed, radius } = layout

    gl.bindFramebuffer(gl.FRAMEBUFFER, strip.buffer)
    gl.viewport(0, 0, strip.width, strip.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.activeTexture(gl.TEXTURE0)
    use(card)
    gl.uniform1i(card.uniform('u_photo'), 0)
    gl.uniform2f(card.uniform('u_strip'), strip.width, strip.height)

    const reach = (width / 2 + bleed) / slot + 1
    for (let i = Math.floor(position - reach); i <= Math.ceil(position + reach); i++) {
      const offset = i - position
      const focus = Math.abs(offset) < 1 ? (Math.cos(Math.PI * offset) + 1) / 2 : 0
      const scale = 1 + (CENTRE_SCALE - 1) * focus
      const w = cardW * scale
      const h = cardH * scale
      const x = width / 2 + offset * slot - w / 2 + bleed
      if (x + w < 0 || x > width + bleed * 2) continue
      const photo = photos[mod(i, photos.length)]
      const frameAspect = w / h
      gl.bindTexture(gl.TEXTURE_2D, photo.texture)
      gl.uniform4f(card.uniform('u_rect'), x * s, ((height - h) / 2) * s, w * s, h * s)
      gl.uniform1f(card.uniform('u_radius'), radius * scale * s)
      gl.uniform2f(card.uniform('u_cover'), Math.min(1, frameAspect / photo.aspect), Math.min(1, photo.aspect / frameAspect))
      gl.uniform1f(card.uniform('u_focus'), focus)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.disable(gl.BLEND)
    use(lens)
    gl.bindTexture(gl.TEXTURE_2D, strip.texture)
    gl.uniform1i(lens.uniform('u_strip'), 0)
    gl.uniform2f(lens.uniform('u_view'), width, height)
    gl.uniform1f(lens.uniform('u_edge'), edge)
    gl.uniform1f(lens.uniform('u_bleed'), bleed)
    gl.uniform1f(lens.uniform('u_dpr'), dpr)
    gl.uniform1f(lens.uniform('u_time'), clock)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  function tick(now: number) {
    frame = 0
    if (disposed || !visible) return
    const delta = Math.min((now - (lastTime || now)) / 1000, 0.05)
    lastTime = now
    clock += delta
    if (!drag) {
      const gap = target - position
      position = Math.abs(gap) < 0.0005 ? target : position + gap * (1 - Math.exp(-FOLLOW_SPEED * delta))
    }
    draw()
    frame = requestAnimationFrame(tick)
  }
  function wake() {
    if (frame || !visible || disposed) return
    lastTime = 0
    frame = requestAnimationFrame(tick)
  }

  function track(event: PointerEvent) {
    const { trail } = drag!
    trail.push({ x: event.clientX, time: event.timeStamp })
    while (trail.length > 1 && event.timeStamp - trail[0].time > 100) trail.shift()
  }
  function release() {
    drag = null
    host.classList.remove('cursor-grabbing')
    wake()
  }
  const listen = <K extends keyof HTMLElementEventMap>(type: K, handler: (event: HTMLElementEventMap[K]) => void, options?: AddEventListenerOptions) =>
    host.addEventListener(type, handler, { ...options, signal: events.signal })

  const sizes = new ResizeObserver(() => { resize(); draw() })
  const sight = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake() })

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    disposed = true
    onReady(false)
  }, { signal: events.signal })

  Promise.all(images.map((image) => image.decode().then(() => image))).then((loaded) => {
    if (disposed) return
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    photos = loaded.map((image) => {
      const texture = makeTexture(gl)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
      return { texture, aspect: image.naturalWidth / image.naturalHeight }
    })
    resize()
    draw()
    onReady(true)
    sizes.observe(host)
    sight.observe(host)

    listen('pointerdown', (event) => {
      if (event.button > 0) return
      host.setPointerCapture(event.pointerId)
      drag = { id: event.pointerId, startX: event.clientX, from: position, trail: [] }
      track(event)
      host.classList.add('cursor-grabbing')
      wake()
    })
    listen('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.id || !layout) return
      position = drag.from - (event.clientX - drag.startX) / layout.slot
      track(event)
    })
    listen('pointerup', (event) => {
      if (!drag || event.pointerId !== drag.id || !layout) return
      track(event)
      const [oldest] = drag.trail
      const seconds = (event.timeStamp - oldest.time) / 1000
      const speed = seconds > 0 ? -(event.clientX - oldest.x) / layout.slot / seconds : 0
      // A flick carries at most two cards.
      target = Math.round(position + Math.max(-2, Math.min(2, speed * 0.2)))
      release()
    })
    listen('pointercancel', (event) => {
      if (event.pointerId !== drag?.id) return
      target = Math.round(position)
      release()
    })
    listen('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      target = Math.round(target) + (event.key === 'ArrowRight' ? 1 : -1)
      wake()
    })
    listen('wheel', (event) => {
      if (!layout || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      position += (event.deltaMode === 1 ? event.deltaX * 16 : event.deltaX) / layout.slot
      target = position
      clearTimeout(wheelTimer)
      wheelTimer = window.setTimeout(() => { target = Math.round(position); wake() }, 150)
      wake()
    }, { passive: false })
  }).catch((error) => console.warn('Carousel photos failed to load, showing the plain row.', error))

  return () => {
    disposed = true
    cancelAnimationFrame(frame)
    clearTimeout(wheelTimer)
    events.abort()
    sizes.disconnect()
    sight.disconnect()
    photos.forEach((photo) => gl.deleteTexture(photo.texture))
    freeStrip()
    gl.deleteBuffer(quad)
    gl.deleteProgram(card.handle)
    gl.deleteProgram(lens.handle)
  }
}
