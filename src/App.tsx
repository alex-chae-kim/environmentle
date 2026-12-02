import { useEffect, useMemo, useState } from 'react'
import { AboutData } from './components/AboutData'
import { ColumnLegend } from './components/ColumnLegend'
import { EndPanel } from './components/EndPanel'
import { GuessCard } from './components/GuessCard'
import { GuessInput } from './components/GuessInput'
import { HintPanel } from './components/HintPanel'
import { HowToPlay } from './components/HowToPlay'
import { Modal } from './components/Modal'
import { StatsView } from './components/StatsView'
import { MAX_GUESSES } from './config/game'
import { useGame } from './hooks/useGame'
import { getHints, wrongGuessCount } from './lib/hints'
import { scoreGuess } from './lib/score'
import { buildShareText } from './lib/share'
import { model, nameIndex } from './model'
import { siteUrl, store } from './session'

const nameOf = (iso3: string) => model.byIso3.get(iso3)?.name ?? iso3

type Panel = 'help' | 'stats' | 'about' | null

const ICON_BUTTON =
  'flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-sky-500 dark:text-slate-300 dark:hover:bg-slate-800'

function App() {
  const { state, stats, guess, session, puzzleNumber } = useGame()
  // Only animate guesses made in this session, not ones restored from storage.
  const [restoredCount] = useState(state.guesses.length)
  // Open How to play automatically on the first visit.
  const [panel, setPanel] = useState<Panel>(() => (store.get(session.keys.seenHelp) ? null : 'help'))
  useEffect(() => {
    store.set(session.keys.seenHelp, '1')
  }, [session.keys.seenHelp])

  const guessed = useMemo(() => new Set(state.guesses), [state.guesses])
  const scored = useMemo(
    () => state.guesses.map((iso3, i) => ({ iso3, number: i + 1, cells: scoreGuess(model, iso3, state.answer) })),
    [state.guesses, state.answer],
  )
  const rows = useMemo(() => [...scored].reverse(), [scored])
  const answer = model.byIso3.get(state.answer)
  const wrong = wrongGuessCount(state)
  const hints = useMemo(() => (answer ? getHints(answer, wrong) : null), [answer, wrong])

  const shareText = useMemo(
    () =>
      state.status === 'playing'
        ? ''
        : buildShareText({
            puzzleNumber,
            status: state.status,
            rows: scored.map((r) => r.cells.map((c) => c.tier)),
            maxGuesses: MAX_GUESSES,
            url: siteUrl(),
          }),
    [state.status, scored, puzzleNumber],
  )

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-4 px-4 py-4 sm:py-6">
      <header className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <h1 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">Environmentle</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            #{puzzleNumber}
            {session.overridden && ' (dev)'} ·{' '}
            {state.status === 'playing'
              ? `Guess ${state.guesses.length + 1} of ${MAX_GUESSES}`
              : state.status === 'won'
                ? 'Solved'
                : 'Not solved'}
          </p>
        </div>
        <nav aria-label="Game menu" className="flex gap-1">
          <button type="button" className={ICON_BUTTON} aria-label="How to play" onClick={() => setPanel('help')}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" />
            </svg>
          </button>
          <button type="button" className={ICON_BUTTON} aria-label="Statistics" onClick={() => setPanel('stats')}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 20V11M12 20V5M19 20v-6" />
            </svg>
          </button>
          <button type="button" className={ICON_BUTTON} aria-label="About the data" onClick={() => setPanel('about')}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6M12 7.5h.01" />
            </svg>
          </button>
        </nav>
      </header>

      <main className="flex flex-col gap-4">
        {state.status === 'playing' ? (
          <>
            <GuessInput index={nameIndex} guessed={guessed} nameOf={nameOf} onGuess={guess} />
            {hints && <HintPanel hints={hints} />}
          </>
        ) : (
          answer && (
            <EndPanel
              status={state.status}
              answer={answer}
              guessCount={state.guesses.length}
              maxGuesses={MAX_GUESSES}
              model={model}
              shareText={shareText}
              takeFocus={state.guesses.length > restoredCount}
            />
          )
        )}

        <section aria-label="Your guesses" className="flex flex-col gap-2">
          <ColumnLegend columns={model.columns} />
          {rows.length === 0 ? (
            <p className="py-6 text-center text-slate-600 dark:text-slate-400">
              Guess a country to see how its environmental figures compare with today&rsquo;s answer.
            </p>
          ) : (
            <ol className="flex flex-col gap-2">
              {rows.map((row) => (
                <GuessCard
                  key={row.iso3}
                  name={nameOf(row.iso3)}
                  guessNumber={row.number}
                  cells={row.cells}
                  columns={model.columns}
                  animate={row.number > restoredCount}
                />
              ))}
            </ol>
          )}
        </section>
      </main>

      <footer className="mt-auto pt-6 text-center text-xs text-slate-600 dark:text-slate-400">
        Data: Yale EPI 2026, Our World in Data, Climate Change Laws of the World, Van Coppenolle (2025).{' '}
        <button type="button" className="underline hover:text-slate-900 dark:hover:text-white" onClick={() => setPanel('about')}>
          About the data
        </button>
      </footer>

      <Modal open={panel === 'help'} onClose={() => setPanel(null)} title="How to play">
        <HowToPlay />
      </Modal>
      <Modal open={panel === 'stats'} onClose={() => setPanel(null)} title="Statistics">
        <StatsView stats={stats} today={session.day} />
      </Modal>
      <Modal open={panel === 'about'} onClose={() => setPanel(null)} title="About the data">
        <AboutData model={model} />
      </Modal>
    </div>
  )
}

export default App
