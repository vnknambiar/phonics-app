import { useCallback, useEffect, useRef, useState } from 'react'
import { SpeakerIcon } from '../../components/icons'
import { PictureCard } from '../../components/PictureCard'
import { RoundButton } from '../../components/RoundButton'
import { letterSound, line, word } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import { shuffle, type StepProps } from './types'

const TARGETS = 3

/**
 * Sound Hunt (worksheet 1, for the ear): six pictures, three of which start
 * with the sound. Tapping any picture says its name; the right ones get a star.
 */
export function SoundHunt({ lesson, say, cheer, onDone }: StepProps) {
  const [cards] = useState(() =>
    shuffle([
      ...shuffle(lesson.hunt.targets).slice(0, TARGETS).map((w) => ({ word: w, target: true })),
      ...shuffle(lesson.hunt.others).slice(0, 3).map((w) => ({ word: w, target: false })),
    ]),
  )
  const [found, setFound] = useState<string[]>([])
  const [wobble, setWobble] = useState<string | null>(null)
  const [complete, setComplete] = useState(false)
  const misses = useRef(0)

  const instructions = useCallback(
    () => say([line('huntIntro'), letterSound(lesson.letter, 'long')]),
    [say, lesson.letter],
  )

  useEffect(() => {
    void instructions()
  }, [instructions])

  const tap = async (card: { word: string; target: boolean }) => {
    if (complete) return
    if (!card.target) {
      setWobble(card.word)
      window.setTimeout(() => setWobble(null), 500)
      misses.current += 1
      await say(word(card.word))
      // After two misses in a row, remind the child which sound to listen for.
      if (misses.current >= 2) {
        misses.current = 0
        void instructions()
      }
      return
    }
    misses.current = 0
    if (found.includes(card.word)) {
      void say(word(card.word))
      return
    }
    playPop(1.3)
    const next = [...found, card.word]
    setFound(next)
    if (next.length < TARGETS) {
      void say(word(card.word))
      return
    }
    setComplete(true)
    await say(word(card.word))
    await cheer()
    onDone()
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 short:flex-row short:gap-6">
      <RoundButton label="Hear the sound again" onClick={() => void instructions()}>
        <SpeakerIcon className="size-9" />
      </RoundButton>
      <div className="grid grid-cols-2 gap-[min(4vw,1.25rem)] landscape:grid-cols-3">
        {cards.map((card) => (
          <PictureCard
            key={card.word}
            word={card.word}
            found={found.includes(card.word)}
            wobble={wobble === card.word}
            onTap={() => void tap(card)}
            className="w-[min(36vw,19dvh,11rem)] landscape:w-[min(22vw,26dvh,11rem)] short:w-[min(18vw,24dvh)]"
          />
        ))}
      </div>
    </div>
  )
}
