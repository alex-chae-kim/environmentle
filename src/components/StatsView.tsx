import { winPercent } from '../lib/about'
import { displayedStreak, type Stats } from '../lib/storage'

export function StatsView({ stats, today }: { stats: Stats; today: number }) {
  const items = [
    { label: 'Played', value: stats.played },
    { label: 'Win %', value: winPercent(stats.played, stats.wins) },
    { label: 'Current streak', value: displayedStreak(stats, today) },
    { label: 'Max streak', value: stats.maxStreak },
  ]
  return (
    <div>
      <dl className="grid grid-cols-4 gap-2 text-center">
        {items.map((i) => (
          <div key={i.label} className="flex flex-col-reverse">
            <dt className="text-xs leading-tight text-slate-600 dark:text-slate-300">{i.label}</dt>
            <dd className="text-3xl font-bold tabular-nums">{i.value}</dd>
          </div>
        ))}
      </dl>
      {stats.played === 0 && (
        <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-300">
          Finish today&rsquo;s puzzle to start your stats.
        </p>
      )}
      <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
        Stats are stored only in this browser.
      </p>
    </div>
  )
}
