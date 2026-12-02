import { useEffect, useState } from 'react'
import { formatCountdown, nextLocalMidnight } from '../lib/daily'

/** Time until the next puzzle; offers a reload once it's available. */
export function Countdown() {
  const [now, setNow] = useState(() => new Date())
  const [target] = useState(() => nextLocalMidnight(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const remaining = target.getTime() - now.getTime()
  if (remaining <= 0) {
    return (
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="rounded-md border border-sky-700 px-3 py-1.5 text-sm font-semibold text-sky-800 hover:bg-sky-50 dark:border-sky-400 dark:text-sky-300 dark:hover:bg-sky-950"
      >
        Play the new puzzle
      </button>
    )
  }
  return (
    <p className="text-sm text-slate-600 dark:text-slate-300">
      Next puzzle in{' '}
      {/* Hidden from screen readers so it isn't announced every second. */}
      <span className="font-semibold tabular-nums" aria-hidden="true">
        {formatCountdown(remaining)}
      </span>
      <span className="sr-only">
        {Math.floor(remaining / 3_600_000)} hours and {Math.floor((remaining % 3_600_000) / 60_000)} minutes
      </span>
    </p>
  )
}
