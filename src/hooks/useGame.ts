import { useCallback, useMemo, useState } from 'react'
import { DAILY_SEED } from '../config/game'
import { answerForDay } from '../lib/daily'
import { replayGuesses, submitGuess, type GuessError } from '../lib/game'
import { parseSavedGame, parseStats, recordResult, SAVE_VERSION, type SavedGame, type Stats } from '../lib/storage'
import type { GameState } from '../lib/types'
import { model } from '../model'
import { startSession, store } from '../session'

const isKnown = (iso3: string) => model.byIso3.has(iso3)

export function useGame() {
  const [session] = useState(startSession)
  const { day, keys } = session
  const answer = useMemo(
    () => answerForDay(day, model.countries.map((c) => c.iso3), DAILY_SEED),
    [day],
  )

  const [state, setState] = useState<GameState>(() => {
    const saved = parseSavedGame(store.getJson(keys.game), day)
    return replayGuesses(day, answer, saved?.guesses ?? [], isKnown)
  })
  const [stats, setStats] = useState<Stats>(() => parseStats(store.getJson(keys.stats)))

  const guess = useCallback(
    (iso3: string): GuessError | null => {
      const out = submitGuess(state, iso3, isKnown)
      if (!out.ok) return out.error
      const next = out.state
      setState(next)
      const save: SavedGame = { version: SAVE_VERSION, day: next.day, guesses: next.guesses }
      store.setJson(keys.game, save)

      // recordResult is idempotent per day, so a finished game is only counted once.
      const nextStats = recordResult(stats, next.day, next.status)
      if (nextStats !== stats) {
        setStats(nextStats)
        store.setJson(keys.stats, nextStats)
      }
      return null
    },
    [state, stats, keys],
  )

  return { state, stats, guess, session, puzzleNumber: day + 1 }
}
