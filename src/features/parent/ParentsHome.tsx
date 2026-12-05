import { useState } from 'react'
import { useNavigate } from 'react-router'
import { LEVEL_1 } from '../../content/level1'
import { loadProgress, markLettersDone, resetProgress } from '../../lib/progress'
import { isGateOpen } from '../auth/gate'
import { ParentalGate } from '../auth/ParentalGate'

const card = 'mt-4 rounded-3xl bg-white p-5 shadow-[0_4px_0_rgba(36,50,74,0.08)]'

/**
 * The parents' area. For now it shows Level 1 progress on this device,
 * which letters to practise after the quiz, and lets a grown-up open
 * everything or start again. Accounts, child profiles, reports and the
 * subscription arrive in Phases 4 to 7.
 * Opening this address directly still asks the parental gate question.
 */
export function ParentsHome() {
  const navigate = useNavigate()
  const [allowed, setAllowed] = useState(isGateOpen)
  const [progress, setProgress] = useState(loadProgress)
  const [confirming, setConfirming] = useState(false)

  if (!allowed) {
    return <ParentalGate onPass={() => setAllowed(true)} onCancel={() => navigate('/map')} />
  }

  const startAgain = () => {
    if (!confirming) {
      setConfirming(true)
      return
    }
    resetProgress()
    setProgress(loadProgress())
    setConfirming(false)
  }

  const openEverything = () => {
    setProgress(markLettersDone(LEVEL_1.map((l) => l.letter)))
  }

  return (
    <main className="min-h-dvh bg-sky-mid/40 px-4 py-[max(env(safe-area-inset-top),1.5rem)] text-ink select-text">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold">Parents' area</h1>
        <p className="mt-1 text-lg">Progress is saved on this device only, for now.</p>

        <section className={`${card} mt-6`}>
          <h2 className="text-xl font-bold">Level 1: s, a, t, p, i, n</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-lg sm:grid-cols-3">
            {LEVEL_1.map(({ letter }) => (
              <li key={letter} className="flex items-center gap-2">
                <span className="grid size-10 place-items-center rounded-full bg-sky-mid text-2xl font-bold">{letter}</span>
                {progress.lettersDone.includes(letter) ? 'Finished' : 'Not yet'}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-lg">
            <span className="font-bold">Kite Festival quiz: </span>
            {progress.quizDone ? 'finished' : 'not yet'}
          </p>
          {progress.quizDone && (
            <p className="mt-1 text-lg">
              {progress.quizMisses.length > 0
                ? `Worth practising again: ${progress.quizMisses.join(', ')} (needed a second try in the quiz).`
                : 'Every quiz answer was right first time.'}
            </p>
          )}
        </section>

        <section className={card}>
          <h2 className="text-xl font-bold">Trying the app out</h2>
          <p className="mt-2 text-lg">Open every letter and the quiz without playing through them in order.</p>
          <button
            type="button"
            onClick={openEverything}
            className="mt-3 rounded-full border-2 border-peacock px-5 py-2.5 text-lg font-bold text-peacock"
          >
            Open all of Level 1
          </button>
          <button
            type="button"
            onClick={startAgain}
            className="mt-3 ml-0 block rounded-full border-2 border-hibiscus px-5 py-2.5 text-lg font-bold text-hibiscus"
          >
            {confirming ? 'Tap again to clear all progress' : 'Start Level 1 again'}
          </button>
        </section>

        <section className={card}>
          <h2 className="text-xl font-bold">Coming later</h2>
          <p className="mt-2 text-lg">Sign-in, child profiles, progress reports and the subscription for Levels 2 to 7.</p>
        </section>

        <button
          type="button"
          onClick={() => navigate('/map')}
          className="mt-6 rounded-full bg-mango px-6 py-3 text-xl font-bold shadow-[0_6px_0_var(--color-mango-deep)]"
        >
          Back to the map
        </button>
      </div>
    </main>
  )
}
