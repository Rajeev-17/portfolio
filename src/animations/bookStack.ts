import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Book } from '../data/types'

interface Region { x: number; y: number; w: number; h: number }
interface BookSize { length: number; thickness: number; depth: number; turn: number }
interface StackedBook { mesh: THREE.Mesh; book: Book; size: BookSize; baseX: number; lag: number; flip: 1 | -1 }

const PX = 24 // texture pixels per world unit
const GAP = 0.9
const SUN = [-18, 30, 40] as const
const FRONT = 7 // z the camera looks at, just in front of the spines
const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif'
const SERIF = 'Georgia, "Iowan Old Style", "Times New Roman", serif'

/** Stable 0..1 number from text, so a book keeps its size between visits. */
function seeded(text: string) {
  let hash = 2166136261
  for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  // Extra mixing: short, similar titles would otherwise land close together.
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507)
  return ((hash ^ (hash >>> 13)) >>> 0) / 4294967296
}

function sizeOf({ title }: Book): BookSize {
  return {
    length: Math.max(17.7 + 5.8 * seeded(title), Math.min(23.5, title.length * 0.78)),
    thickness: 1.5 + 2.6 * seeded(`${title}/thick`),
    depth: 11.5 + 4 * seeded(`${title}/deep`),
    turn: (seeded(`${title}/turn`) - 0.5) * 0.08,
  }
}

const isSerif = (book: Book) => seeded(`${book.title}/font`) > 0.55

function shade(hex: string, amount: number) {
  const value = parseInt(hex.slice(1), 16)
  const channel = (shift: number) => Math.round(Math.min(255, Math.max(0, ((value >> shift) & 255) + 255 * amount)))
  return `rgb(${channel(16)}, ${channel(8)}, ${channel(0)})`
}

function fitFont(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, size: number, family: string, weight: number) {
  ctx.font = `${weight} ${size}px ${family}`
  const width = ctx.measureText(text).width
  if (width > maxWidth) ctx.font = `${weight} ${Math.max(8, Math.floor((size * maxWidth) / width))}px ${family}`
}

/** Paints spine, front cover, page edges and back onto one canvas per book. */
function paintBook(book: Book, size: BookSize) {
  const width = Math.round(PX * size.length)
  const spine: Region = { x: 0, y: 0, w: width, h: Math.round(PX * size.thickness) }
  const y = spine.h + 4
  const h = Math.round((PX * size.depth) / 2)
  const cover: Region = { x: 0, y, w: Math.round(width / 2), h }
  const pages: Region = { x: cover.w + 4, y, w: Math.round(width / 4), h }
  const back: Region = { x: pages.x + pages.w + 4, y, w: width - pages.x - pages.w - 4, h }

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = y + h
  const ctx = canvas.getContext('2d')!
  const inside = (region: Region, paint: (w: number, h: number) => void) => {
    ctx.save()
    ctx.translate(region.x, region.y)
    ctx.beginPath()
    ctx.rect(0, 0, region.w, region.h)
    ctx.clip()
    paint(region.w, region.h)
    ctx.restore()
  }
  const serif = isSerif(book)

  inside(spine, (w, height) => {
    const pad = 0.06 * w
    const authorW = 0.26 * w
    ctx.fillStyle = book.cover
    ctx.fillRect(0, 0, w, height)
    if (book.accent) {
      ctx.fillStyle = book.accent
      ctx.fillRect(w - authorW - 1.5 * pad, 0, authorW + 1.5 * pad, height)
    }
    // Rounded-spine shading.
    const light = ctx.createLinearGradient(0, 0, 0, height)
    light.addColorStop(0, 'rgba(0,0,0,0.28)')
    light.addColorStop(0.18, 'rgba(0,0,0,0)')
    light.addColorStop(0.5, 'rgba(255,255,255,0.06)')
    light.addColorStop(0.82, 'rgba(0,0,0,0)')
    light.addColorStop(1, 'rgba(0,0,0,0.32)')
    ctx.fillStyle = light
    ctx.fillRect(0, 0, w, height)

    const title = serif ? book.title : book.title.toUpperCase()
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'left'
    ctx.fillStyle = book.ink
    fitFont(ctx, title, w - 3.4 * pad - authorW, Math.min(0.42 * height, 34), serif ? SERIF : FONT, serif ? 500 : 700)
    ctx.fillText(title, pad, 0.52 * height)
    ctx.textAlign = 'right'
    ctx.globalAlpha = 0.85
    ctx.fillStyle = book.accent ? book.accentInk ?? book.ink : book.ink
    fitFont(ctx, book.author, authorW, Math.min(0.3 * height, 22), serif ? FONT : SERIF, 400)
    ctx.fillText(book.author, w - pad, 0.52 * height)
  })
  inside(cover, (w, height) => {
    ctx.fillStyle = book.cover
    ctx.fillRect(0, 0, w, height)
    if (book.accent) { ctx.fillStyle = book.accent; ctx.fillRect(0, 0, w, 0.22 * height) }
    ctx.fillStyle = book.ink
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    fitFont(ctx, book.title, 0.8 * w, 0.2 * height, serif ? SERIF : FONT, 600)
    ctx.fillText(book.title, w / 2, 0.55 * height)
  })
  inside(pages, (w, height) => {
    ctx.fillStyle = '#efe9dc'
    ctx.fillRect(0, 0, w, height)
    for (let line = 0; line < height; line += 2) {
      ctx.fillStyle = `rgba(120, 100, 70, ${0.05 + 0.12 * Math.random()})`
      ctx.fillRect(0, line, w, 1)
    }
    const board = Math.max(2, 0.08 * height)
    ctx.fillStyle = shade(book.cover, -0.05)
    ctx.fillRect(0, 0, w, board)
    ctx.fillRect(0, height - board, w, board)
  })
  inside(back, (w, height) => { ctx.fillStyle = book.cover; ctx.fillRect(0, 0, w, height) })

  return { canvas, faces: [pages, pages, cover, back, spine, pages] }
}

/** Points each side of the box (+x -x +y -y +z -z) at its own part of the canvas. */
function mapFaces(geometry: THREE.BufferGeometry, faces: Region[], canvas: HTMLCanvasElement) {
  const uv = geometry.attributes.uv as THREE.BufferAttribute
  for (const group of geometry.groups) {
    const { x, y, w, h } = faces[group.materialIndex ?? 0]
    const [u0, u1] = [(x + 1) / canvas.width, (x + w - 1) / canvas.width]
    const [v0, v1] = [1 - (y + h - 1) / canvas.height, 1 - (y + 1) / canvas.height]
    for (let i = group.start; i < group.start + group.count; i++) {
      uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0))
    }
  }
  geometry.clearGroups()
}

function paperGrain() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const image = ctx.createImageData(256, 256)
  for (let i = 0; i < 256 * 256; i++) {
    const weave = (Math.sin(1.7 * (i % 256)) + Math.sin(1.7 * Math.floor(i / 256))) * 18
    image.data.fill(128 + weave + (Math.random() - 0.5) * 70, i * 4, i * 4 + 3)
    image.data[i * 4 + 3] = 255
  }
  ctx.putImageData(image, 0, 0)
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(10, 24)
  return texture
}

/**
 * A pile of 3D books that pans with the page, leans with scroll speed, and
 * slides a book out under the mouse. `section` is the tall scroll area,
 * `host` the sticky viewport inside it, `card` the hover preview.
 */
export function mountBookStack(section: HTMLElement, host: HTMLElement, card: HTMLElement, books: Book[]) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  const canvas = renderer.domElement
  canvas.style.display = 'block'
  host.append(canvas)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(12, 1, 1, 2000)
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 1.1))
  const sun = new THREE.DirectionalLight(0xfff1dd, 2.2)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.0004
  sun.shadow.radius = 4
  scene.add(sun, sun.target)
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.6)
  fill.position.set(30, 5, 20)
  scene.add(fill)

  const grain = paperGrain()
  const trash: { dispose(): void }[] = [grain]
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

  let floor = 0
  const stack: StackedBook[] = books
    .map((book) => ({ book, size: sizeOf(book) }))
    .sort((a, b) => a.size.length - b.size.length)
    .map(({ book, size }, index) => {
      const box = new RoundedBoxGeometry(size.length, size.thickness, size.depth, 3, Math.min(0.35, 0.2 * size.thickness))
      const geometry = box.index ? box.toNonIndexed() : box
      if (geometry !== box) geometry.groups = box.groups
      const art = paintBook(book, size)
      mapFaces(geometry, art.faces, art.canvas)
      const map = new THREE.CanvasTexture(art.canvas)
      map.colorSpace = THREE.SRGBColorSpace
      map.anisotropy = anisotropy
      const material = new THREE.MeshStandardMaterial({ map, bumpMap: grain, bumpScale: 0.6, roughness: 0.8 })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.castShadow = mesh.receiveShadow = true
      floor -= size.thickness / 2
      mesh.position.y = floor
      mesh.rotation.y = size.turn
      floor -= size.thickness / 2 + GAP
      scene.add(mesh)
      trash.push(geometry, map, material)
      return { mesh, book, size, baseX: 0, lag: 0.06 + (index % 4) * 0.018, flip: index % 2 ? 1 : -1 }
    })

  const top = stack[0].mesh.position.y + 2
  const bottom = stack[stack.length - 1].mesh.position.y - 5
  const longest = Math.max(...stack.map(({ size }) => size.length))
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let viewHeight = 1
  let distance = 1
  let lookY = top
  let lean = 0
  let lastScroll = window.scrollY
  let lastTime = 0
  let frame = 0
  let onScreen = false
  let placed = false
  let hovered: StackedBook | null = null

  function resize() {
    const { clientWidth: w, clientHeight: h } = host
    if (!w || !h) return
    renderer.setSize(w, h)
    camera.aspect = w / h
    const viewWidth = Math.max(w / 12, longest + 1)
    const spread = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    distance = viewWidth / (spread * camera.aspect)
    viewHeight = spread * distance
    camera.updateProjectionMatrix()
    // Right-aligned beside the text on desktop, centred when stacked.
    const desktop = window.matchMedia('(min-width: 1024px)').matches
    for (const item of stack) {
      item.baseX = desktop ? viewWidth / 2 - item.size.length / 2 - 0.2 : 0
      if (!placed) item.mesh.position.x = item.baseX
    }
    placed = true
    const lens = sun.shadow.camera
    lens.left = -viewWidth / 2
    lens.right = viewWidth / 2
    lens.top = viewHeight / 2 + 12
    lens.bottom = -viewHeight / 2 - 12
    lens.updateProjectionMatrix()
    wake()
  }

  /** Where the camera should look for the current scroll position. */
  function aim() {
    const from = top - viewHeight / 2
    const to = bottom + viewHeight / 2
    if (from < to) return (top + bottom) / 2
    const rect = section.getBoundingClientRect()
    const travel = rect.height - host.clientHeight
    const progress = travel > 0 ? -rect.top / travel : (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
    return THREE.MathUtils.lerp(from, to, THREE.MathUtils.clamp(progress, 0, 1))
  }

  function render(now: number) {
    frame = 0
    const steps = lastTime ? Math.min((now - lastTime) / 16.67, 4) : 1
    lastTime = now
    const ease = (rate: number) => 1 - Math.pow(1 - rate, steps)

    if (!calm) {
      lean += (window.scrollY - lastScroll) * 9e-4
      lean = THREE.MathUtils.clamp(lean * Math.pow(0.9, steps), -0.22, 0.22)
    }
    lastScroll = window.scrollY

    const goal = aim()
    lookY += (goal - lookY) * (calm ? 1 : ease(0.12))
    camera.position.set(0, lookY + 0.14 * distance, FRONT + distance)
    camera.lookAt(0, lookY, FRONT)
    // Move the light in whole shadow texels, otherwise shadow edges shimmer.
    const texel = (viewHeight + 24) / sun.shadow.mapSize.y / 0.85
    const lightY = Math.round(lookY / texel) * texel
    sun.position.set(SUN[0], SUN[1] + lightY, SUN[2])
    sun.target.position.set(0, lightY, 0)

    let moving = Math.abs(goal - lookY) > 0.001 || Math.abs(lean) > 5e-4
    for (const item of stack) {
      const { rotation, position } = item.mesh
      const x = item.baseX + (item === hovered ? -2.5 : 0)
      rotation.x += (lean - rotation.x) * ease(item.lag)
      rotation.z += (0.12 * lean * item.flip - rotation.z) * ease(item.lag)
      position.x += (x - position.x) * (calm ? 1 : ease(0.2))
      if (Math.abs(lean - rotation.x) > 5e-4 || Math.abs(x - position.x) > 0.001) moving = true
    }
    renderer.render(scene, camera)
    if (moving) wake()
    else lastTime = 0
  }
  function wake() {
    if (!frame && onScreen) frame = requestAnimationFrame(render)
  }

  const ray = new THREE.Raycaster()
  const point = new THREE.Vector2()
  function pick(event: MouseEvent) {
    const rect = canvas.getBoundingClientRect()
    point.set(((event.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((event.clientY - rect.top) / rect.height) * 2)
    ray.setFromCamera(point, camera)
    const hit = ray.intersectObjects(stack.map(({ mesh }) => mesh), false)[0]
    return stack.find(({ mesh }) => mesh === hit?.object) ?? null
  }

  function preview(item: StackedBook | null, event?: PointerEvent) {
    if (!item || !event) { card.style.opacity = '0'; return }
    const { book } = item
    if (card.dataset.book !== book.title) {
      card.dataset.book = book.title
      const cover = card.querySelector<HTMLElement>('[data-cover]')!
      cover.style.background = book.accent ? `linear-gradient(${book.accent} 0 24%, ${book.cover} 24%)` : book.cover
      cover.style.color = book.ink
      cover.style.fontFamily = isSerif(book) ? SERIF : FONT
      card.querySelectorAll('[data-title]').forEach((node) => { node.textContent = book.title })
      card.querySelector('[data-author]')!.textContent = book.author
    }
    const rect = canvas.getBoundingClientRect()
    const edge = new THREE.Vector3(item.baseX - item.size.length / 2 - 1.8, item.mesh.position.y, FRONT).project(camera)
    const x = Math.max(0, ((edge.x + 1) / 2) * rect.width - card.offsetWidth)
    const y = THREE.MathUtils.clamp(event.clientY - rect.top - card.offsetHeight / 2, 0, Math.max(0, rect.height - card.offsetHeight))
    card.style.transform = `translate(${x}px, ${y}px)`
    card.style.opacity = '1'
  }
  function clear() {
    hovered = null
    canvas.style.cursor = ''
    preview(null)
    wake()
  }

  const events = new AbortController()
  const { signal } = events
  window.addEventListener('scroll', () => { if (hovered) clear(); wake() }, { passive: true, signal })
  canvas.addEventListener('pointermove', (event) => {
    const item = event.pointerType === 'mouse' ? pick(event) : null
    preview(item, event)
    if (item === hovered) return
    hovered = item
    canvas.style.cursor = item ? 'pointer' : ''
    wake()
  }, { signal })
  canvas.addEventListener('pointerleave', clear, { signal })
  canvas.addEventListener('click', (event) => {
    const item = pick(event)
    if (item) window.open(item.book.url, '_blank', 'noopener')
  }, { signal })

  const sight = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; wake() })
  sight.observe(section)
  const sizes = new ResizeObserver(resize)
  sizes.observe(host)
  resize()

  return () => {
    cancelAnimationFrame(frame)
    onScreen = false
    events.abort()
    sight.disconnect()
    sizes.disconnect()
    trash.forEach((item) => item.dispose())
    renderer.dispose()
    canvas.remove()
  }
}
