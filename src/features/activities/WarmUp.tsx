import { motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { KiteShape } from '../../components/KiteShape'
import { MIXED_COLOURS } from '../../components/kitePalette'
import { SpeakerIcon } from '../../components/icons'
import { RoundButton } from '../../components/RoundButton'
import { findLesson } from '../../content/level1'
import { letterSound, line, modelSound } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import { shuffle, type StepProps } from './types'
import { warmUpRounds } from './wordPlans'

/** How a learned letter is said: held if stretchy, quick otherwise. */
const soundOf = (letter: string) => {
  const lesson = findLesson(letter)
  return lesson ? modelSound(lesson) : [letterSound(letter)]
}

/**
 * Warm-up: a quick recap of earlier sounds before a new letter.
 * Priyanka says a sound and the child taps the kite that makes it.
 */
export function WarmUp({ lesson, say, cheer, onDone }: StepProps) {
  const [rounds] = useState(() => warmUpRounds(lesson))
  // Mixed colours, so the colour never gives the answer away.
  const [colours] = useState(() => shuffle(MIXED_COLOURS))
  const [round, setRound] = useState(0)
  const [solved, setSolved] = useState(false)
  const [wobble, setWobble] = useState<string | null>(null)
  const current = rounds[round]

  const prompt = useCallback(() => {
    if (!current) return Promise.resolve(false)
    return say([line(round === 0 ? 'warmUp' : 'canYouFind'), ...soundOf(current.answer)])
  }, [current, round, say])

  useEffect(() => {
    if (current) void prompt()
    else onDone()
  }, [current, prompt, onDone])

  const tap = async (letter: string) => {
    if (solved || !current) return
    if (letter !== current.answer) {
      playPop(0.6)
      setWobble(letter)
      window.setTimeout(() => setWobble(null), 500)
      await say(soundOf(current.answer))
      return
    }
    setSolved(true)
    playPop(1.4)
    await say(soundOf(letter))
    if (round + 1 < rounds.length) {
      setSolved(false)
      setRound(round + 1)
    } else {
      await cheer()
      onDone()
    }
  }

  if (!current) return null

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 short:flex-row short:gap-8">
      <RoundButton label="Hear the sound again" onClick={() => void prompt()}>
        <SpeakerIcon className="size-9" />
      </RoundButton>
      <div className="flex gap-[min(5vw,2rem)]">
        {current.choices.map((letter, i) => (
          <motion.button
            key={`${round}-${letter}`}
            type="button"
            onClick={() => void tap(letter)}
            aria-label={`Kite with the letter ${letter}`}
            whileTap={{ scale: 0.92 }}
            animate={
              solved && letter === current.answer
                ? { scale: 1.15, y: -12 }
                : wobble === letter
                  ? { rotate: [0, -12, 12, -6, 6, 0] }
                  : { rotate: [-3, 3, -3] }
            }
            transition={wobble === letter ? { duration: 0.5 } : { duration: 2.5, repeat: solved ? 0 : Infinity }}
            className="w-[min(26vw,22dvh,9rem)]"
          >
            <KiteShape letter={letter} colours={colours[(round + i) % colours.length]} className="w-full drop-shadow-[0_5px_0_rgba(36,50,74,0.15)]" />
          </motion.button>
        ))}
      </div>
      <div className="flex gap-2" aria-label={`Round ${round + 1} of ${rounds.length}`}>
        {rounds.map((_, i) => (
          <span key={i} className={`size-3 rounded-full ${i <= round ? 'bg-ink/70' : 'bg-white/80'}`} />
        ))}
      </div>
    </div>
  )
}
