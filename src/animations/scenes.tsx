import type { ReactNode } from 'react'
import gsap from 'gsap'
import type { SceneId } from '../data/types'

/**
 * Four small 320x180 scenes. The SVG is drawn in its finished state, so it is
 * also the poster; `play` rewinds it and animates back to that state.
 */
interface Scene {
  background: string
  art: ReactNode
  play: (root: Element) => gsap.core.Timeline
}

const mono = 'ui-monospace, "Cascadia Code", Consolas, monospace'
const sans = 'ui-sans-serif, system-ui, sans-serif'

/** Reveals an SVG text node letter by letter. */
function type(tl: gsap.core.Timeline, node: Element, speed: number, at?: gsap.Position) {
  // React renders the full text; keep it so a replay can start again.
  const full = (node.getAttribute('data-text') ?? '')
  const state = { count: 0 }
  tl.set(node, { textContent: '' }, 0)
  tl.to(state, {
    count: full.length,
    duration: full.length * speed,
    ease: 'none',
    onUpdate: () => { node.textContent = full.slice(0, Math.round(state.count)) },
  }, at)
}

const models = [
  { y: 46, name: 'Local model', note: 'on your machine', color: '#a3e635' },
  { y: 134, name: 'Hosted model', note: 'free endpoint', color: '#38bdf8' },
]

const parts = [
  { x: 82, y: 32, name: 'Frontend', color: '#fb923c', from: [-70, -40] },
  { x: 162, y: 32, name: 'Backend', color: '#38bdf8', from: [70, -40] },
  { x: 82, y: 92, name: 'AI', color: '#a3e635', from: [-70, 40] },
  { x: 162, y: 92, name: 'Security', color: '#f472b6', from: [70, 40] },
]

export const scenes: Record<SceneId, Scene> = {
  router: {
    background: '#0d1208',
    art: (
      <>
        <g fill="none" stroke="#3f4a30" strokeWidth="1.5">
          <path d="M84 90H130" />
          <path d="M190 82C215 82 205 46 226 46" />
          <path d="M190 98C215 98 205 134 226 134" />
        </g>
        <g fontFamily={sans} textAnchor="middle">
          <rect x="24" y="74" width="60" height="32" rx="8" fill="#1a2212" stroke="#3f4a30" />
          <text x="54" y="93.500" fontSize="9" fill="#e4e4e7">Your app</text>
          <g data-hub>
            <rect x="130" y="66" width="60" height="48" rx="12" fill="#a3e635" />
            <text x="160" y="93.500" fontSize="10.500" fontWeight="700" fill="#14180d">Codemon</text>
          </g>
          {models.map(({ y, name, note, color }) => (
            <g key={name} data-model>
              <rect x="226" y={y - 18} width="74" height="36" rx="9" fill="#1a2212" stroke={color} />
              <text x="263" y={y - 1} fontSize="8.500" fontWeight="600" fill="#f4f4f5">{name}</text>
              <text x="263" y={y + 10} fontSize="6.500" fill="#a1a1aa">{note}</text>
            </g>
          ))}
        </g>
        <circle data-dot r="4" fill="#fff" cx="84" cy="90" />
      </>
    ),
    play: (root) => {
      const q = gsap.utils.selector(root)
      const cards = q('[data-model]')
      const tl = gsap.timeline()
      tl.set(cards, { opacity: 0.35 }, 0).set(q('[data-dot]'), { attr: { cx: 84, cy: 90 }, opacity: 1 }, 0)
      models.forEach(({ y }, i) => {
        tl.to(q('[data-dot]'), { attr: { cx: 130, cy: 90 }, duration: 0.5, ease: 'power2.inOut' }, i ? '+=0.35' : 0.3)
          .fromTo(q('[data-hub]'), { scale: 1 }, { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, svgOrigin: '160 90' })
          .set(q('[data-dot]'), { attr: { cx: 190, cy: i ? 98 : 82 } })
          .to(q('[data-dot]'), { attr: { cx: 226 }, duration: 0.55, ease: 'none' })
          .to(q('[data-dot]'), { attr: { cy: y }, duration: 0.55, ease: 'power2.inOut' }, '<')
          .to(cards[i], { opacity: 1, duration: 0.3 })
          .to(q('[data-dot]'), { attr: { cx: 190, cy: i ? 98 : 82 }, duration: 0.45, ease: 'power2.inOut' }, '+=0.25')
          .set(q('[data-dot]'), { attr: { cx: 130, cy: 90 } })
          .to(q('[data-dot]'), { attr: { cx: 84 }, duration: 0.4, ease: 'power2.out' })
      })
      return tl
    },
  },

  components: {
    background: '#1a0f08',
    art: (
      <>
        <rect data-frame x="74" y="24" width="172" height="132" rx="14" fill="none" stroke="#7c4a26" strokeWidth="1.500" />
        {parts.map(({ x, y, name, color }) => (
          <g key={name} data-part>
            <rect x={x} y={y} width="76" height="56" rx="9" fill={color} />
            <rect x={x + 10} y={y + 11} width="22" height="5" rx="2.500" fill="#000" opacity=".28" />
            <rect x={x + 10} y={y + 20} width="40" height="4" rx="2" fill="#000" opacity=".16" />
            <text x={x + 10} y={y + 45} fontFamily={sans} fontSize="10" fontWeight="700" fill="#18110b">{name}</text>
          </g>
        ))}
      </>
    ),
    play: (root) => {
      const q = gsap.utils.selector(root)
      return gsap.timeline()
        .fromTo(q('[data-part]'),
          { x: (i: number) => parts[i].from[0], y: (i: number) => parts[i].from[1], rotation: (i: number) => (i % 2 ? 14 : -14), opacity: 0, transformOrigin: '50% 50%' },
          { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.9, stagger: 0.28, ease: 'back.out(1.5)' }, 0.15)
        .fromTo(q('[data-frame]'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, '-=0.2')
        .fromTo(root.querySelectorAll('[data-part], [data-frame]'), { scale: 1 }, { scale: 1.04, svgOrigin: '160 90', duration: 0.16, yoyo: true, repeat: 1, ease: 'power1.inOut' })
    },
  },

  prompt: {
    background: '#1a0a14',
    art: (
      <>
        <rect x="24" y="14" width="272" height="24" rx="12" fill="#2b1222" stroke="#6b2a50" />
        <text data-type data-text="A site for a small coffee shop" x="38" y="29.500" fontFamily={sans} fontSize="9.500" fill="#fce7f3">A site for a small coffee shop</text>
        <circle data-send cx="282" cy="26" r="8" fill="#ec4899" />
        <path d="m282 29.500V22.500m-3 3 3-3 3 3" fill="none" stroke="#fff" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round" />
        <rect data-page x="24" y="46" width="272" height="120" rx="8" fill="#fff7fb" />
        <g data-block><rect x="34" y="54" width="26" height="5" rx="2.500" fill="#be185d" /><rect x="238" y="54" width="48" height="5" rx="2.500" fill="#fbcfe8" /></g>
        <g data-block><rect x="34" y="66" width="252" height="44" rx="5" fill="#ec4899" /><rect x="44" y="76" width="96" height="8" rx="3" fill="#fff" /><rect x="44" y="89" width="62" height="5" rx="2.500" fill="#fff" opacity=".65" /></g>
        {[34, 121, 208].map((x) => (
          <g key={x} data-block><rect x={x} y="118" width="78" height="26" rx="4" fill="#fbcfe8" /><rect x={x} y="149" width="50" height="4" rx="2" fill="#d4a5bd" /></g>
        ))}
      </>
    ),
    play: (root) => {
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline()
      tl.set(q('[data-page], [data-block]'), { opacity: 0 }, 0)
      type(tl, q('[data-type]')[0], 0.05, 0.3)
      tl.fromTo(q('[data-send]'), { scale: 1 }, { scale: 0.8, svgOrigin: '282 26', duration: 0.12, yoyo: true, repeat: 1 }, '+=0.2')
        .fromTo(q('[data-page]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, '+=0.25')
        .fromTo(q('[data-block]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.16, ease: 'power3.out' }, '-=0.15')
      return tl
    },
  },

  terminal: {
    background: '#06141a',
    art: (
      <>
        <rect x="24" y="16" width="272" height="148" rx="10" fill="#0a1f27" stroke="#1c4350" />
        {['#f87171', '#fbbf24', '#4ade80'].map((fill, i) => <circle key={fill} cx={38 + i * 11} cy="29" r="3.200" fill={fill} />)}
        <g fontFamily={mono} fontSize="9">
          <text x="38" y="58" fill="#22d3ee">you</text>
          <text data-type data-text="show the largest files here" x="66" y="58" fill="#e4e4e7">show the largest files here</text>
          <g data-think>
            <text x="38" y="80" fill="#a3e635">agent</text>
            <text x="74" y="80" fill="#71929c">translating to a command</text>
          </g>
          <text x="38" y="102" fill="#71929c">$</text>
          <text data-type data-text="ls -S | head -3" x="48" y="102" fill="#fff">ls -S | head -3</text>
          {['video.mp4', 'dataset.csv', 'notes.pdf'].map((file, i) => <text key={file} data-out x="48" y={120 + i * 14} fill="#94b8c2">{file}</text>)}
        </g>
      </>
    ),
    play: (root) => {
      const q = gsap.utils.selector(root)
      const [request, command] = q('[data-type]')
      const tl = gsap.timeline()
      tl.set(q('[data-think], [data-out]'), { opacity: 0 }, 0)
      type(tl, request, 0.055, 0.3)
      tl.to(q('[data-think]'), { opacity: 1, duration: 0.25 }, '+=0.3')
      type(tl, command, 0.06, '+=0.8')
      tl.to(q('[data-out]'), { opacity: 1, duration: 0.1, stagger: 0.12 }, '+=0.35')
      return tl
    },
  },
}
