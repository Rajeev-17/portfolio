import { useParams } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { BackButton } from '../components/BackButton'
import { Container } from '../components/Container'
import { PageLayout } from '../components/PageLayout'
import { Prose } from '../components/Prose'
import { articles, articlesPage, profile } from '../data/portfolio'
import type { Article } from '../data/types'
import { formatDate } from '../hooks/formatDate'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFound } from './NotFound'

export function Articles() {
  usePageMeta(`Articles - ${profile.name}`, articlesPage.intro)
  return (
    <PageLayout title={articlesPage.title} intro={articlesPage.intro}>
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="enter-group flex max-w-3xl flex-col space-y-16">
          {articles.map((article) => <ArticleCard key={article.slug} article={article} split />)}
        </div>
      </div>
    </PageLayout>
  )
}

function ArticleBody({ article }: { article: Article }) {
  usePageMeta(`${article.title} - ${profile.name}`, article.description)
  return (
    <Container className="mt-16 lg:mt-32">
      <div className="xl:relative">
        <div className="mx-auto max-w-2xl">
          <BackButton label="Go back to articles" />
          <article className="enter-group">
            <time dateTime={article.date} className="mb-4 flex items-center text-base text-zinc-400 dark:text-zinc-500">
              <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
              <span className="ml-3">{formatDate(article.date)}</span>
            </time>
            <header>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">{article.title}</h1>
            </header>
            <Prose blocks={article.body} className="mt-8" />
          </article>
        </div>
      </div>
    </Container>
  )
}

export function ArticleDetail() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  return article ? <ArticleBody article={article} /> : <NotFound />
}
