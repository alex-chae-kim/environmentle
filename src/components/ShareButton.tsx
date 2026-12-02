import { useState } from 'react'
import { copyText } from '../clipboard'

type CopyState = 'idle' | 'copied' | 'failed'

export function ShareButton({ text }: { text: string }) {
  const [state, setState] = useState<CopyState>('idle')

  async function onClick() {
    setState((await copyText(text)) ? 'copied' : 'failed')
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        className="rounded-md bg-sky-700 px-4 py-2 font-semibold text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
      >
        Share result
      </button>
      <p role="status" className="mt-1 min-h-5 text-sm text-slate-600 dark:text-slate-300">
        {state === 'copied' && 'Copied to clipboard!'}
        {state === 'failed' && 'Couldn’t copy automatically. Select the text below and copy it.'}
      </p>
      {state === 'failed' && (
        <textarea
          readOnly
          aria-label="Share text"
          value={text}
          rows={text.split('\n').length}
          onFocus={(e) => e.currentTarget.select()}
          className="mt-1 w-full rounded-md border border-slate-300 bg-slate-50 p-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      )}
    </div>
  )
}
