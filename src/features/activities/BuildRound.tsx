import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { KiteShape } from '../../components/KiteShape'
import { SpeakerIcon } from '../../components/icons'
import { RoundButton } from '../../components/RoundButton'
import { letterSound, line, word as wordClip } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import { pause, shuffle, type Say } from './types'

type BuildRoundProps = {
  word: string
  /** Letters the child has learned, for the extra choices. */
  known: string[]
  say: Say
  onDone: () => void
}

/**
 * Build It: Priyanka says a word and the child taps letter kites, in order,
 * to spell it. A wrong kite just wiggles and says its sound; after two
 * misses the right kite starts to glow.
 */
export function BuildRound({ word, known, say, onDone }: BuildRoundProps) {
  const letters = [...word]
  const [tiles] = useState(() => {
    const extras = shuffle(known.filter((l) => !letters.includes(l))).slice(0, 2)
    return shuffle([...letters, ...extras])
  })
  const [filled, setFilled] = useState(0)
  const [used, setUsed] = useState<number[]>([])
  const [wobble, setWobble] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const misses = useRef(0)
  const finished = filled >= letters.length

  useEffect(() => {
    void say([line('buildIntro'), wordClip(word)])
  }, [say, word])

  const tap = async (index: number) => {
    if (finished || used.includes(index)) return
    const letter = tiles[index]
    if (letter !== letters[filled]) {
      setWobble(index)
      window.setTimeout(() => setWobble(null), 500)
      misses.current += 1
      if (misses.current >= 2) setHint(true)
      void say(letterSound(letter))
      return
    }
    misses.current = 0
    setHint(false)
    playPop(1.2 + filled * 0.1)
    setUsed([...used, index])
    const next = filled + 1
    setFilled(next)
    if (next < letters.length) {
      void say(letterSound(letter))
      return
    }
    await say(letterSound(letter))
    await pause(300)
    await say([wordClip(word), line('youBuiltIt')])
    onDone()
  }

  const target = letters[filled]
  const hintIndex = hint ? tiles.findIndex((l, i) => l === target && !used.includes(i)) : -1

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <RoundButton label="Hear the word again" onClick={() => void say(wordClip(word))}>
        <SpeakerIcon className="size-9" />
      </RoundButton>

      {/* the empty boxes the word goes into */}
      <div className="flex gap-2" aria-label={`Spelling: ${letters.slice(0, filled).join('')}`}>
        {letters.map((letter, i) => (
          <div
            key={i}
            className={`grid aspect-square w-[min(16vw,12dvh,5.5rem)] place-items-center rounded-2xl border-4 text-[min(11vw,8dvh,3.5rem)] leading-none font-bold ${
              i < filled ? 'border-parrot bg-white text-ink' : i === filled ? 'border-mango bg-white/70' : 'border-white/80 bg-white/40'
            }`}
          >
            {i < filled ? letter : ''}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-[min(3vw,1rem)]">
        {tiles.map((letter, i) => (
          <motion.button
            key={i}
            type="button"
            onClick={() => void tap(i)}
            aria-label={`Kite with the letter ${letter}`}
            disabled={used.includes(i)}
            animate={
              wobble === i
                ? { rotate: [0, -12, 12, -6, 6, 0] }
                : hintIndex === i
                  ? { scale: [1, 1.15, 1] }
                  : { scale: 1 }
            }
            transition={hintIndex === i ? { duration: 0.9, repeat: Infinity } : { duration: 0.5 }}
            className={`w-[min(19vw,15dvh,6.5rem)] transition-opacity ${used.includes(i) ? 'opacity-25' : ''}`}
          >
            <KiteShape letter={letter} className="w-full drop-shadow-[0_5px_0_rgba(36,50,74,0.15)]" />
          </motion.button>
        ))}
      </div>
    </div>
  )
}
