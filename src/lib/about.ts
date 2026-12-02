/** Helpers for the About the data page. */
import type { Country, DataYears } from './types'

/** "2024" if every country's value is from one year, else "2022–2025". Null years are ignored. */
export function yearRange(countries: readonly Country[], field: keyof DataYears): string | null {
  const years = countries.map((c) => c.years[field]).filter((y): y is number => y !== null)
  if (years.length === 0) return null
  const min = Math.min(...years)
  const max = Math.max(...years)
  return min === max ? String(min) : `${min}–${max}`
}

/** Win percentage, rounded; 0 when no games have been played. */
export function winPercent(played: number, wins: number): number {
  return played === 0 ? 0 : Math.round((wins / played) * 100)
}
