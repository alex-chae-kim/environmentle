/**
 * Per-page-load session: which day is being played, and the storage it saves to.
 */
import { LAUNCH_DATE, STORAGE_PREFIX } from './config/game'
import { dayIndex, parseDayParam } from './lib/daily'
import { browserStorage, SafeStore, storageKeys } from './lib/storage'

export const store = new SafeStore(browserStorage())

export interface Session {
  day: number
  /** True when `?day=N` is in use (development only). */
  overridden: boolean
  keys: ReturnType<typeof storageKeys> & { seenHelp: string }
}

export function startSession(): Session {
  let day = dayIndex(new Date(), LAUNCH_DATE)
  let overridden = false
  if (import.meta.env.DEV) {
    const override = parseDayParam(window.location.search)
    if (override !== null) {
      day = override
      overridden = true
    }
  }
  // Dev overrides use their own keys so testing other days can't clobber real progress.
  const prefix = overridden ? `${STORAGE_PREFIX}:dev` : STORAGE_PREFIX
  return { day, overridden, keys: { ...storageKeys(prefix), seenHelp: `${STORAGE_PREFIX}:seenHelp` } }
}

/** Public URL of the game, used in the share text. */
export function siteUrl(): string {
  return new URL(import.meta.env.BASE_URL, window.location.origin).href
}
