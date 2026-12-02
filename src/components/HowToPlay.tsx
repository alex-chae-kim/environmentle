import { HINT_SCHEDULE, MAX_GUESSES, THRESHOLDS } from '../config/game'
import type { Tier } from '../lib/types'
import { TIER_CLASSES } from './tierStyles'

const LEGEND: { tier: Tier; sample: string; text: string }[] = [
  { tier: 'exact', sample: '✓', text: 'Exact match' },
  { tier: 'green', sample: '', text: `Very close: within ${THRESHOLDS.green} percentile points` },
  { tier: 'yellow', sample: '', text: `Close: within ${THRESHOLDS.yellow} points` },
  { tier: 'orange', sample: '', text: `Somewhat far: within ${THRESHOLDS.orange} points` },
  { tier: 'red', sample: '', text: `Far: more than ${THRESHOLDS.orange} points apart` },
  { tier: 'na', sample: '—', text: 'No data for one of the two countries' },
]

export function HowToPlay() {
  return (
    <div className="space-y-4 text-sm leading-relaxed">
      <p>
        Find the secret country in {MAX_GUESSES} guesses. Each guess shows that country&rsquo;s environmental figures,
        compared with the answer&rsquo;s.
      </p>

      <div>
        <h3 className="mb-1.5 font-semibold">Colors</h3>
        <p className="mb-2 text-slate-600 dark:text-slate-300">
          Every country is ranked on each figure. The color shows how far apart your
          guess and the answer are in ranking.
        </p>
        <ul className="space-y-1">
          {LEGEND.map((row) => (
            <li key={row.tier} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`inline-flex h-6 w-8 shrink-0 items-center justify-center rounded text-xs font-bold ${TIER_CLASSES[row.tier]}`}
              >
                {row.sample}
              </span>
              {row.text}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-1 font-semibold">Arrows</h3>
        <p>
          <strong aria-hidden="true">↑</strong> means the answer&rsquo;s figure is <strong>higher</strong> than your
          guess&rsquo;s, <strong aria-hidden="true">↓</strong> means it&rsquo;s <strong>lower</strong>. For net-zero
          targets, ↑ means the answer&rsquo;s target is later and ↓ means earlier. &ldquo;No target&rdquo; counts as the
          latest of all.
        </p>
        <p className="mt-1 text-slate-600 dark:text-slate-300">
          Each column header says whether higher or lower is better for the environment. Tap a header for details.
        </p>
      </div>

      <div>
        <h3 className="mb-1 font-semibold">Hints</h3>
        <ul className="list-disc space-y-0.5 pl-5">
          {HINT_SCHEDULE.map((h) => (
            <li key={h.id}>
              {h.label} after {h.afterWrong} wrong guesses
            </li>
          ))}
        </ul>
      </div>

      <p className="text-slate-600 dark:text-slate-300">A new country every day at midnight, your local time.</p>
    </div>
  )
}
