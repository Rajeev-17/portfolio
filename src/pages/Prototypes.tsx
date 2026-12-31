import { cardTitle } from '../components/Card'
import { PageLayout } from '../components/PageLayout'
import { PrototypePlayer } from '../components/PrototypePlayer'
import { profile, prototypes, prototypesPage } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'

export function Prototypes() {
  usePageMeta(`Prototypes - ${profile.name}`, prototypesPage.intro)
  return (
    <PageLayout title={prototypesPage.title} intro={prototypesPage.intro}>
      <ul className="enter-group divide-y divide-zinc-100 dark:divide-zinc-700/40">
        {prototypes.map((prototype) => (
          <li key={prototype.title} className="grid grid-cols-1 gap-6 py-10 first:pt-0 md:grid-cols-5 md:gap-12">
            <div className="md:col-span-3">
              <h2 className={cardTitle}>{prototype.title}</h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{prototype.description}</p>
            </div>
            <div className="md:col-span-2"><PrototypePlayer prototype={prototype} /></div>
          </li>
        ))}
      </ul>
    </PageLayout>
  )
}
