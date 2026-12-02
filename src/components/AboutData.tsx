import { yearRange } from '../lib/about'
import type { GameModel } from '../lib/data'

export function AboutData({ model }: { model: GameModel }) {
  return (
    <div className="space-y-5 text-sm leading-relaxed">
      {/* TODO(author): replace this intro with your own text. */}
      <p>
        Environmentle was made by 4 students with the goal of giving players a more global view of how countries are handling environmental policy.
      </p>

      <section>
        <h3 className="mb-2 font-semibold">The figures</h3>
        <dl className="space-y-3">
          {model.columns.map((col) => {
            const years = col.yearField ? yearRange(model.countries, col.yearField) : null
            return (
              <div key={col.id} className="rounded-md border border-slate-200 p-3 dark:border-slate-700">
                <dt className="font-semibold">
                  {col.label}{' '}
                  <span className="font-normal text-slate-500 dark:text-slate-400">
                    · {col.betterWhen} is better · {years ? `data year ${years}` : col.yearNote}
                  </span>
                </dt>
                <dd className="mt-1">{col.tooltip}</dd>
                <dd className="mt-1 text-xs text-slate-600 dark:text-slate-300">{model.meta.sources[col.source]}</dd>
              </div>
            )
          })}
        </dl>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
          Each figure uses the latest year available for that country. Dataset built {model.meta.generated};{' '}
          {model.countries.length} countries (every country ranked in the 2026 EPI).
        </p>
      </section>

      <section>
        <h3 className="mb-1 font-semibold">How the colors work</h3>
        <p>
          Raw numbers are hard to compare: 0.3 Mt and 3 Mt of CO₂ are both tiny next to China&rsquo;s 12.4 Gt. So for
          each figure, every country gets a percentile rank from 0 to 100 among all {model.countries.length} countries.
          A tile&rsquo;s color shows how far apart your guess and the answer are in that ranking, not in the raw
          numbers. Countries with equal values share the same rank.
        </p>
      </section>

      <section>
        <h3 className="mb-1 font-semibold">Questions worth thinking about</h3>
        {/* TODO(author): write the full discussion. */}
        <ul className="list-disc space-y-1 pl-5">
          <li>Is per-person or total emissions a fairer measure of responsibility?</li>
          <li>Do more climate laws always mean better environmental outcomes?</li>
          <li>What does a net-zero target mean if it&rsquo;s only a pledge, or decades away?</li>
        </ul>
      </section>
    </div>
  )
}
