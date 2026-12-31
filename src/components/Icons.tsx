import type { SVGProps } from 'react'
import type { SocialKind } from '../data/types'

type IconProps = SVGProps<SVGSVGElement>
const line = { fill: 'none', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const SunIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" strokeWidth={1.5} strokeLinecap="round" {...p}>
    <circle cx="12" cy="12" r="4.25" />
    <path d="M12 2.75v1.5M12 19.75v1.5M21.25 12h-1.5M4.25 12h-1.5M18.54 5.46l-1.06 1.06M6.52 17.48l-1.06 1.06M18.54 18.54l-1.06-1.06M6.52 6.52 5.46 5.46" fill="none" />
  </svg>
)
export const MoonIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M17.5 16A7.5 7.5 0 1 1 8 6.5a7 7 0 0 0 9.5 9.5Z" />
    <path d="M17 2.75c0 2.9-1.35 4.25-4.25 4.25 2.9 0 4.25 1.35 4.25 4.25 0-2.9 1.35-4.25 4.25-4.25-2.9 0-4.25-1.35-4.25-4.25Z" />
  </svg>
)
export const CloseIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path d="m17 7-10 10M7 7l10 10" stroke="currentColor" {...line} /></svg>
)
export const ChevronDownIcon = (p: IconProps) => (
  <svg viewBox="0 0 8 6" aria-hidden="true" {...p}><path d="M1.75 1.75 4 4.25l2.25-2.5" {...line} /></svg>
)
export const ChevronRightIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...p}><path d="M6.75 5.75 9.25 8l-2.5 2.25" {...line} /></svg>
)
export const ArrowLeftIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...p}><path d="M7.25 11.25 3.75 8l3.5-3.25M3.75 8h8.5" {...line} /></svg>
)
export const ArrowDownIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...p}><path d="M4.75 8.75 8 12.25l3.25-3.5M8 12.25v-8.5" {...line} /></svg>
)
export const PlayIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2Z" /></svg>
)
export const ReplayIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path d="M5 12a7 7 0 1 0 2.2-5.1M7.5 3.5v3.75h3.75" stroke="currentColor" {...line} /></svg>
)
export const BriefcaseIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}>
    <rect x="2.75" y="6.75" width="18.5" height="14.5" rx="3" className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500" />
    <path d="M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5M3 14h6.5l1.6 1.2a1.5 1.5 0 0 0 1.8 0l1.6-1.2H21" className="stroke-zinc-400 dark:stroke-zinc-500" />
  </svg>
)

const socialPaths: Record<SocialKind, { d: string; box?: string }> = {
  github: {
    box: '-2 -2 28 28',
    d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  linkedin: { d: 'M5.4 3h13.2A2.4 2.4 0 0 1 21 5.4v13.2a2.4 2.4 0 0 1-2.4 2.4H5.4A2.4 2.4 0 0 1 3 18.6V5.4A2.4 2.4 0 0 1 5.4 3Zm.4 6.7v8.5h2.7V9.7H5.8Zm1.35-4.1a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1ZM10.2 9.7v8.5h2.7v-4.3c0-1.2.5-1.95 1.5-1.95s1.35.75 1.35 1.95v4.3h2.7v-4.9c0-2.4-1.2-3.8-3.15-3.8-1.15 0-1.95.55-2.4 1.35V9.7h-2.7Z' },
  x: { d: 'M13.3 10.8 19.1 4h-1.4l-5.05 5.9L8.65 4H4l6.1 8.9L4 20h1.4l5.3-6.2L15 20h4.65l-6.35-9.2ZM5.9 5.05H8l10.1 13.9H16L5.9 5.05Z' },
  instagram: { d: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 1.7A3.3 3.3 0 0 0 4.7 8v8A3.3 3.3 0 0 0 8 19.3h8a3.3 3.3 0 0 0 3.3-3.3V8A3.3 3.3 0 0 0 16 4.7H8Zm4 2.7a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 1.7a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Zm4.8-3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z' },
  email: { d: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm.25 2.2a.75.75 0 0 0-1 1.1l6.25 5.5a.75.75 0 0 0 1 0l6.25-5.5a.75.75 0 0 0-1-1.1L12 12.25 6.25 7.2Z' },
}
export const SocialIcon = ({ kind, ...p }: IconProps & { kind: SocialKind }) => (
  <svg viewBox={socialPaths[kind].box ?? '0 0 24 24'} aria-hidden="true" {...p}><path fillRule="evenodd" clipRule="evenodd" d={socialPaths[kind].d} /></svg>
)
