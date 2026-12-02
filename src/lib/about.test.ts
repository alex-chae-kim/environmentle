import { describe, expect, it } from 'vitest'
import rawDataset from '../data/countries.json'
import { winPercent, yearRange } from './about'
import { parseDataset } from './data'

const countries = parseDataset(rawDataset).countries

describe('yearRange', () => {
  it('collapses a single year and spans multiple', () => {
    expect(yearRange(countries, 'pm25')).toBe('2024')
    expect(yearRange(countries, 'renewables')).toBe('2022–2025') // ignores Palau's null
  })
  it('returns null with no data', () => {
    expect(yearRange([], 'co2')).toBeNull()
  })
})

describe('winPercent', () => {
  it('rounds and handles zero games', () => {
    expect(winPercent(0, 0)).toBe(0)
    expect(winPercent(3, 2)).toBe(67)
    expect(winPercent(4, 4)).toBe(100)
  })
})
