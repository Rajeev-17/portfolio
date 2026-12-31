import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { cardText } from '../components/Card'
import { PageLayout } from '../components/PageLayout'
import { profile, projects, work } from '../data/portfolio'
import type { Project } from '../data/types'
import { usePageMeta } from '../hooks/usePageMeta'

const meta = 'relative z-10 mt-6 text-sm font-medium text-zinc-400'
const area = 'absolute -inset-x-4 -inset-y-6 sm:-inset-x-6 sm:rounded-2xl'

function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className="relative z-30 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-page dark:bg-zinc-800">
        <img src={project.thumbnail} alt="" loading="lazy" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">{project.name}</h2>
      <p className={cardText}>{project.description}</p>
    </>
  )
  return (
    <li className="group relative flex flex-col items-start">
      {project.body ? (
        <>
          <div className={`${area} card-tint z-0`} style={{ '--card-tint': project.tint } as CSSProperties} />
          <Link to={`/projects/${project.slug}`}>
            <span className={`${area} z-30`} />
            <div className="relative z-20">
              {content}
              <p className={`${meta} transition group-hover:text-link dark:text-zinc-200 dark:group-hover:text-teal-500`}>{project.label} · {project.status}</p>
            </div>
          </Link>
        </>
      ) : (
        <>
          {content}
          <p className={`${meta} dark:text-zinc-500`}>{project.label} · Case study coming soon</p>
        </>
      )}
    </li>
  )
}

export function Projects() {
  usePageMeta(`Work - ${profile.name}`, work.intro)
  const [filter, setFilter] = useState(work.filters[0])
  const shown = filter === work.filters[0] ? projects : projects.filter(({ domains }) => domains.includes(filter))

  return (
    <PageLayout title={work.title} intro={work.intro}>
      <div className="mb-12">
        <div role="group" aria-label="Filter projects" className="inline-flex rounded-lg bg-page p-1 dark:bg-zinc-800">
          {work.filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors max-sm:px-2.5 ${filter === name ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100' : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'}`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="enter-group grid min-h-[70vh] grid-cols-1 content-start gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </ul>
    </PageLayout>
  )
}
