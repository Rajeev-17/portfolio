import type { Article } from '../data/types'
import { formatDate } from '../hooks/formatDate'
import { CardLink, cardText, cardTitle } from './Card'

const dateText = 'relative z-10 order-first mb-3 text-sm text-zinc-400 dark:text-zinc-500'

/** `split` puts the date in its own column, as on the Articles page. */
export function ArticleCard({ article, split = false }: { article: Article; split?: boolean }) {
  return (
    <article className={split ? 'md:grid md:grid-cols-4 md:items-baseline' : ''}>
      <div className="group relative flex flex-col items-start md:col-span-3">
        <h2 className={cardTitle}>
          <CardLink href={`/articles/${article.slug}`}>{article.title}</CardLink>
        </h2>
        <time dateTime={article.date} className={`${dateText} flex items-center pl-3.5 ${split ? 'md:hidden' : ''}`}>
          <span className="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
            <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
          </span>
          {formatDate(article.date)}
        </time>
        <p className={cardText}>{article.description}</p>
      </div>
      {split && (
        <time dateTime={article.date} className={`${dateText} mt-1 hidden md:block`}>{formatDate(article.date)}</time>
      )}
    </article>
  )
}
