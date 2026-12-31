import { ArrowDownIcon, BriefcaseIcon } from '../components/Icons'
import { profile, workCard } from '../data/portfolio'
import type { WorkRow } from '../data/types'

function Row({ row }: { row: WorkRow }) {
  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        {row.logo ? (
          <img src={row.logo} alt="" className="h-7 w-7 rounded-full" />
        ) : (
          <span aria-hidden="true" style={{ backgroundColor: row.color }} className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white">{row.initials}</span>
        )}
      </div>
      <div className="flex min-w-0 flex-auto items-start justify-between gap-x-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{row.title}</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{row.role}</p>
        </div>
        <div className="flex-none text-right text-xs whitespace-nowrap text-zinc-500 dark:text-zinc-400">
          <p>{row.note}</p>
          <p>{row.dates}</p>
        </div>
      </div>
    </li>
  )
}

export function WorkCard() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex items-center text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">{workCard.title}</span>
        <span className="ml-auto text-xs font-normal text-zinc-500 dark:text-zinc-400">{workCard.note}</span>
      </h2>
      <ol className="mt-6 space-y-4">{workCard.rows.map((row) => <Row key={row.title} row={row} />)}</ol>
      <a
        href={profile.resume}
        download
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-zinc-50 px-3 py-2 text-sm font-medium text-zinc-900 transition hover:bg-page active:text-zinc-900/60 active:transition-none dark:bg-zinc-800/50 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:active:text-zinc-50/70"
      >
        Download Resume
        <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50" />
      </a>
    </div>
  )
}
