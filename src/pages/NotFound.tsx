import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { profile } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFound() {
  usePageMeta(`Page not found - ${profile.name}`)
  return (
    <Container className="mt-24 sm:mt-40">
      <div className="flex flex-col items-center text-center">
        <p className="text-base font-semibold text-zinc-400 dark:text-zinc-500">404</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">Page not found</h1>
        <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">There is nothing at this address.</p>
        <Link to="/" className="mt-4 text-sm font-medium text-zinc-800 transition hover:text-link dark:text-zinc-100 dark:hover:text-teal-400">Go back home</Link>
      </div>
    </Container>
  )
}
