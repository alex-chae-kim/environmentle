import type { Tier } from '../lib/types'

/** Tailwind classes per tile tier. Colors themselves are tokens in index.css. */
export const TIER_CLASSES: Record<Tier, string> = {
  exact: 'bg-tile-exact text-white ring-2 ring-inset ring-white/60',
  green: 'bg-tile-green text-white',
  yellow: 'bg-tile-yellow text-tile-ink-dark',
  orange: 'bg-tile-orange text-tile-ink-dark',
  red: 'bg-tile-red text-white',
  na: 'bg-tile-na text-slate-700 dark:text-slate-200',
}
