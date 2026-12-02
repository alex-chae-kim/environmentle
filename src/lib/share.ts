/**
 * Wordle-style share text. It contains only the puzzle number, the score and
 * colored squares, never a country name, code or value, so it can't leak the answer.
 */
import type { GameStatus, Tier } from './types'

export const TIER_EMOJI: Record<Tier, string> = {
  exact: '🟩',
  green: '🟩',
  yellow: '🟨',
  orange: '🟧',
  red: '🟥',
  na: '⬜',
}

export interface ShareInput {
  puzzleNumber: number
  status: Exclude<GameStatus, 'playing'>
  /** One array of tiers per guess, oldest first, in column order. */
  rows: Tier[][]
  maxGuesses: number
  url: string
}

export function buildShareText({ puzzleNumber, status, rows, maxGuesses, url }: ShareInput): string {
  const score = status === 'won' ? String(rows.length) : 'X'
  const grid = rows.map((tiers) => tiers.map((t) => TIER_EMOJI[t]).join('')).join('\n')
  return `Environmentle #${puzzleNumber} ${score}/${maxGuesses}\n\n${grid}\n\n${url}`
}
