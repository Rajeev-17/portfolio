import { CardLink, cardText, cardTitle } from '../components/Card'
import { PageLayout } from '../components/PageLayout'
import { profile, uses, usesPage } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'
import { Library } from '../sections/Library'

export function Uses() {
  usePageMeta(`Uses - ${profile.name}`, usesPage.intro)
  return (
    <PageLayout title={usesPage.title} intro={usesPage.intro}>
      <div className="enter-group grid grid-cols-1 gap-20 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-20">
          {uses.map((section) => (
            <section key={section.title}>
              <h2 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{section.title}</h2>
              <ul className="mt-8 space-y-12">
                {section.items.map(({ name, text, url }) => (
                  <li key={name} className="group relative flex flex-col items-start">
                    <h3 className={cardTitle}>{url ? <CardLink href={url}>{name}</CardLink> : name}</h3>
                    <p className={cardText}>{text}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <Library />
      </div>
    </PageLayout>
  )
}
