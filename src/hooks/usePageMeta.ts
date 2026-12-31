import { useEffect } from 'react'
import { profile } from '../data/portfolio'

export function usePageMeta(title: string, description: string = profile.description) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
