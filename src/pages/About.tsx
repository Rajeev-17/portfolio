import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SocialIcon } from '../components/Icons'
import { about, profile, socials, timeline } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'

const iconLink = 'group flex text-sm font-medium text-black/50 transition hover:text-black dark:text-white/70 dark:hover:text-white'
const small = 'text-sm text-zinc-600 dark:text-zinc-400'

export function About() {
  usePageMeta(`About - ${profile.name}`, about.paragraphs[0])
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="enter-group grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <div className="group relative aspect-square rotate-3 overflow-hidden rounded-2xl bg-page dark:bg-zinc-800">
              <img src={profile.portrait} alt={profile.name} width={800} height={800} className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:grayscale-0" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-zinc-900/10 dark:ring-white/10" />
            </div>
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">{about.greeting}</h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="lg:pl-20">
          <ul>
            {socials.filter(({ url }) => url).map(({ kind, label, url }) => (
              <li key={kind} className="mt-4 flex first:mt-0">
                <a href={url} className={iconLink}>
                  <SocialIcon kind={kind} className="h-6 w-6 flex-none fill-current" />
                  <span className="ml-4">{label}</span>
                </a>
              </li>
            ))}
            <li className="mt-8 flex border-t border-zinc-100 pt-8 dark:border-zinc-700/40">
              <a href={`mailto:${profile.email}`} className={iconLink}>
                <SocialIcon kind="email" className="h-6 w-6 flex-none fill-current" />
                <span className="ml-4">{profile.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <section className="mt-16 sm:mt-24">
        <h2 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{about.timelineTitle}</h2>
        <ol className="mt-6 divide-y divide-zinc-100 border-t border-zinc-100 dark:divide-zinc-700/40 dark:border-zinc-700/40">
          {timeline.map((row) => (
            <li key={row.title} className="py-8 md:grid md:grid-cols-4 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{row.title}</h3>
                <p className={`mt-1 ${small}`}>{row.role}</p>
                <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">{row.dates}</p>
              </div>
              <div className="mt-3 md:col-span-3 md:mt-0">
                <p className={small}>{row.summary}</p>
                {row.points && (
                  <ul className={`mt-3 space-y-1.5 ${small}`}>
                    {row.points.map(({ text, link }) => (
                      <li key={text}>
                        {link && <Link to={link.to} className="font-medium text-zinc-800 transition hover:text-link dark:text-zinc-100 dark:hover:text-teal-400">{link.label}</Link>}
                        {text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  )
}
