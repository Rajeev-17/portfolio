import type { ReactNode } from 'react'
import { Container } from './Container'

export function PageLayout({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <Container className="mt-16 sm:mt-32">
      <header className="enter-group max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">{title}</h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">{intro}</p>
      </header>
      <div className="mt-16 [--enter-base:0.16s] sm:mt-20">{children}</div>
    </Container>
  )
}
