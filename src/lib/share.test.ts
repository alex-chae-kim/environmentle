import { describe, expect, it } from 'vitest'
import { COLUMNS } from '../config/columns'
import rawDataset from '../data/countries.json'
import { buildModel, parseDataset } from './data'
import { scoreGuess } from './score'
import { buildShareText } from './share'

const model = buildModel(parseDataset(rawDataset), COLUMNS)
const URL = 'https://example.org/environmentle/'

function shareFor(answer: string, guesses: string[], status: 'won' | 'lost') {
  return buildShareText({
    puzzleNumber: 12,
    status,
    rows: guesses.map((g) => scoreGuess(model, g, answer).map((c) => c.tier)),
    maxGuesses: 6,
    url: URL,
  })
}

describe('buildShareText', () => {
  it('formats a win: header, one row per guess in order, url', () => {
    const text = shareFor('FRA', ['DEU', 'ITA', 'FRA'], 'won')
    const lines = text.split('\n')
    expect(lines[0]).toBe('Environmentle #12 3/6')
    expect(lines[1]).toBe('')
    expect(lines.slice(2, 5).every((l) => [...l].length === COLUMNS.length)).toBe(true)
    expect(lines[4]).toBe('🟩'.repeat(COLUMNS.length)) // the correct guess is all exact
    expect(lines.at(-1)).toBe(URL)
  })

  it('uses X/6 for a loss', () => {
    const text = shareFor('FRA', ['DEU', 'ITA', 'ESP', 'GBR', 'USA', 'CHN'], 'lost')
    expect(text.split('\n')[0]).toBe('Environmentle #12 X/6')
    expect(text.split('\n').filter((l) => /^[🟩🟨🟧🟥⬜]+$/u.test(l))).toHaveLength(6)
  })

  it('shows a gray square for missing data (Palau renewables)', () => {
    expect(shareFor('FRA', ['PLW', 'FRA'], 'won')).toContain('⬜')
  })

  it('never leaks the answer or any guess', () => {
    for (const answer of ['FRA', 'PLW', 'USA', 'CIV']) {
      const guesses = ['DEU', 'BRA', 'IND', answer]
      const text = shareFor(answer, guesses, 'won')
      const body = text.replace(URL, '')
      for (const iso of [answer, ...guesses]) {
        const c = model.byIso3.get(iso)!
        expect(body).not.toContain(c.name)
        expect(body).not.toContain(c.iso3)
        expect(body.toLowerCase()).not.toContain(c.region.toLowerCase())
      }
      // Only the puzzle number and score are digits; no figures leak.
      expect(body.match(/\d+/g)).toEqual(['12', '4', '6'])
    }
  })
})
