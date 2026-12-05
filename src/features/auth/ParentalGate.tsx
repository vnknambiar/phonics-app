import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Caption } from '../../components/Caption'
import { BackspaceIcon, CloseIcon } from '../../components/icons'
import { line } from '../../lib/clips'
import { useVoice } from '../../lib/useVoice'
import { newGateQuestion, openGate } from './gate'

type ParentalGateProps = {
  onPass: () => void
  onCancel: () => void
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'back']

/**
 * Stands between children and anything for adults: settings, sign-in,
 * payments and outside links. A grown-up answers a times-table question.
 * No timers and no lock-outs: a wrong answer just brings a new question.
 */
export function ParentalGate({ onPass, onCancel }: ParentalGateProps) {
  const voice = useVoice()
  const { say } = voice
  const [question, setQuestion] = useState(() => newGateQuestion())
  const [entry, setEntry] = useState('')
  const [wrong, setWrong] = useState(false)
  const answer = String(question.a * question.b)

  useEffect(() => {
    void say(line('grownUps'))
  }, [say])

  const press = (key: string) => {
    if (wrong) return
    if (key === 'back') {
      setEntry((value) => value.slice(0, -1))
      return
    }
    const next = (entry + key).slice(0, answer.length)
    setEntry(next)
    if (next.length < answer.length) return
    if (next === answer) {
      openGate()
      onPass()
    } else {
      setWrong(true)
      window.setTimeout(() => {
        setWrong(false)
        setEntry('')
        setQuestion(newGateQuestion())
      }, 800)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/60 p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, x: wrong ? [0, -10, 10, -6, 6, 0] : 0 }}
        className="relative w-full max-w-sm rounded-3xl bg-white p-6 text-center text-ink shadow-xl select-text"
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          className="absolute top-3 right-3 grid size-12 place-items-center rounded-full bg-sky-mid/60"
        >
          <CloseIcon className="size-6" />
        </button>

        <h2 id="gate-title" className="text-2xl font-bold">
          For grown-ups
        </h2>
        <p className="mt-1 text-lg">To continue, please answer:</p>
        <p className="mt-4 text-4xl font-bold">
          {question.a} × {question.b} = ?
        </p>

        <div aria-live="polite" className="mx-auto mt-4 flex h-14 items-center justify-center gap-2">
          {Array.from({ length: answer.length }, (_, i) => (
            <span
              key={i}
              className={`grid h-14 w-12 place-items-center rounded-xl border-4 text-3xl font-bold ${wrong ? 'border-hibiscus' : 'border-sky-top'}`}
            >
              {entry[i] ?? ''}
            </span>
          ))}
        </div>
        <p className="mt-1 h-6 text-base font-bold text-hibiscus">{wrong ? 'Not quite. Here is a new one.' : ''}</p>

        <div className="mt-2 grid grid-cols-3 gap-2">
          {KEYS.map((key) =>
            key === '' ? (
              <span key="gap" />
            ) : (
              <button
                key={key}
                type="button"
                onClick={() => press(key)}
                aria-label={key === 'back' ? 'Delete' : key}
                className="grid h-14 place-items-center rounded-2xl bg-sky-mid/50 text-2xl font-bold active:bg-sky-top"
              >
                {key === 'back' ? <BackspaceIcon className="size-8" /> : key}
              </button>
            ),
          )}
        </div>
      </motion.div>
      <Caption text={voice.caption} />
    </div>
  )
}
