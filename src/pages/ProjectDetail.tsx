import { useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { Container } from '../components/Container'
import { SocialIcon } from '../components/Icons'
import { Prose } from '../components/Prose'
import { ZoomImage } from '../components/ZoomImage'
import { profile, projects, socials } from '../data/portfolio'
import type { Project } from '../data/types'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFound } from './NotFound'

const pill = 'inline-flex items-center gap-2 rounded-full bg-page px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700'

function CaseStudy({ project }: { project: Project }) {
  usePageMeta(`${project.name} - ${profile.name}`, project.description)
  const github = project.github || socials.find(({ kind }) => kind === 'github')?.url
  return (
    <Container className="mt-16 lg:mt-32">
      <div className="xl:relative">
        <div className="mx-auto max-w-3xl">
          <BackButton label="Go back to work" />
          <article className="enter-group">
            <header className="flex flex-col">
              <p className="flex items-center text-base text-zinc-400 dark:text-zinc-500">
                <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
                <span className="ml-3">{project.label} · {project.status}</span>
              </p>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">{project.name}</h1>
              <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{project.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer" className={pill}>
                    <SocialIcon kind="github" className="h-4 w-4 fill-current" />
                    {project.github ? 'View the code on GitHub' : 'Find me on GitHub'}
                  </a>
                )}
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className={pill}>Visit the live demo ↗</a>}
              </div>
            </header>
            <div className="mt-10"><ZoomImage src={project.thumbnail} alt={`${project.name} preview`} width={1600} height={900} /></div>
            <Prose blocks={project.body!} className="mt-10" />
            <p className="mt-16 border-t border-zinc-100 pt-8 text-sm text-zinc-500 dark:border-zinc-700/40 dark:text-zinc-400">{project.tags.join(' · ')}</p>
          </article>
        </div>
      </div>
    </Container>
  )
}

export function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug && item.body)
  return project ? <CaseStudy project={project} /> : <NotFound />
}
