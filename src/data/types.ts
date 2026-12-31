export type SocialKind = 'github' | 'linkedin' | 'x' | 'instagram' | 'email'

export interface Social { kind: SocialKind; label: string; url: string }

/** Row of the "Work" card on the home page. */
export interface WorkRow {
  title: string
  role: string
  /** Small text, top right. */
  note: string
  /** Small text, bottom right. */
  dates: string
  /** 1-2 letters drawn in the round logo. Set `logo` to use an image instead. */
  initials: string
  logo?: string
  color: string
}

export interface Block {
  type: 'p' | 'h2' | 'h3' | 'ul' | 'quote'
  text?: string
  items?: string[]
}

export interface Project {
  slug: string
  name: string
  description: string
  /** Longer line under the title of the case study. */
  tagline: string
  /** Filter tabs this project appears under. */
  domains: string[]
  label: string
  status: string
  tags: string[]
  thumbnail: string
  /** Hover wash colour behind the card. */
  tint: string
  /** Leave empty to fall back to your GitHub profile. */
  github: string
  /** Leave empty to hide the live button. */
  live: string
  /** Leave out to show "Case study coming soon" instead of a link. */
  body?: Block[]
}

export interface TimelineRow {
  title: string
  role: string
  dates: string
  summary: string
  points?: { text: string; link?: { label: string; to: string } }[]
}

export type SceneId = 'router' | 'components' | 'prompt' | 'terminal'

export interface Prototype {
  title: string
  description: string
  /** Built-in animated scene, used while there is no video. */
  scene: SceneId
  /** Paste a YouTube video id to show a real recording instead. */
  youtubeId: string
}

export interface Article {
  slug: string
  title: string
  date: string
  description: string
  body: Block[]
}

export interface UseItem { name: string; text: string; url?: string }
export interface UseSection { title: string; items: UseItem[] }
export interface Book { title: string; author: string; url: string; cover: string; ink: string; accent?: string; accentInk?: string }
