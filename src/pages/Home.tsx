import { Link } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { Container } from '../components/Container'
import { ChevronRightIcon, SocialIcon } from '../components/Icons'
import { articles, home, photos, photoStart, profile, socials } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'
import { Greeting } from '../sections/Greeting'
import { LiquidCarousel } from '../sections/LiquidCarousel'
import { WorkCard } from '../sections/WorkCard'

export function Home() {
  usePageMeta(`${profile.name} - ${profile.title}`)
  const links = [
    ...socials.filter(({ url }) => url),
    { kind: 'email' as const, label: `Email ${profile.name}`, url: `mailto:${profile.email}` },
  ]
  return (
    <>
      <Container className="mt-9">
        <div className="enter-group flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
          <div className="enter-group max-w-2xl flex-1">
            <Greeting />
            <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
              {home.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-6 flex gap-6">
              {links.map(({ kind, label, url }) => (
                <a key={kind} href={url} aria-label={label} className="group -m-1 p-1">
                  <SocialIcon kind={kind} className="h-6 w-6 fill-black/50 transition group-hover:fill-black dark:fill-white/70 dark:group-hover:fill-white" />
                </a>
              ))}
            </div>
          </div>
          <div className="w-full shrink-0 lg:w-[380px] xl:w-[420px]"><WorkCard /></div>
        </div>
      </Container>

      <LiquidCarousel images={photos} start={photoStart} />

      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Articles</h2>
            {articles.slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} />)}
            <Link to="/articles" className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-800 transition hover:text-link dark:text-zinc-100 dark:hover:text-teal-400">
              View all articles
              <ChevronRightIcon className="h-4 w-4 stroke-current transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </>
  )
}
