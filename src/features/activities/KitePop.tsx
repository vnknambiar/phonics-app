import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { KiteShape } from '../../components/KiteShape'
import { MIXED_COLOURS, type KiteColours } from '../../components/kitePalette'
import { SpeakerIcon } from '../../components/icons'
import { RoundButton } from '../../components/RoundButton'
import { letterSound, line } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import { shuffle, type StepProps } from './types'

const GOAL = 5

interface Kite {
  id: number
  letter: string
  target: boolean
  x: number
  colours: KiteColours
  seconds: number
}

const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)]

/**
 * Kite Pop (worksheet 2, for the eye): kites float up the screen and the
 * child pops the ones carrying the letter. No timer: kites keep coming until
 * five are popped. If the device asks for less motion, the kites stay still.
 */
export function KitePop({ lesson, say, cheer, onDone }: StepProps) {
  const reduceMotion = useReducedMotion()
  const [kites, setKites] = useState<Kite[]>(() => (reduceMotion ? stillKites(lesson.letter, lesson.popOthers) : []))
  const [popped, setPopped] = useState<number[]>([])
  const [wobble, setWobble] = useState<number | null>(null)
  const nextId = useRef(100)
  const sinceTarget = useRef(0)
  const finished = popped.length >= GOAL

  const instructions = () => say([line('popIntro'), letterSound(lesson.letter, 'long')])

  useEffect(() => {
    void say([line('popIntro'), letterSound(lesson.letter, 'long')])
  }, [say, lesson.letter])

  // Send up a new kite every 1.3 seconds; at least every third one is a target.
  useEffect(() => {
    if (reduceMotion || finished) return
    const launch = () => {
      const target = sinceTarget.current >= 2 || Math.random() < 0.45
      sinceTarget.current = target ? 0 : sinceTarget.current + 1
      const kite: Kite = {
        id: nextId.current++,
        letter: target ? lesson.letter : pick(lesson.popOthers),
        target,
        x: 6 + Math.random() * 74,
        colours: pick(MIXED_COLOURS),
        seconds: 8 + Math.random() * 2.5,
      }
      setKites((current) => [...current.slice(-9), kite])
    }
    launch()
    const timer = window.setInterval(launch, 1300)
    return () => window.clearInterval(timer)
  }, [reduceMotion, finished, lesson.letter, lesson.popOthers])

  const tap = (kite: Kite) => {
    if (popped.includes(kite.id) || finished) return
    if (!kite.target) {
      playPop(0.6)
      setWobble(kite.id)
      window.setTimeout(() => setWobble(null), 500)
      return
    }
    playPop(1.5)
    void say(letterSound(lesson.letter, 'short'))
    const next = [...popped, kite.id]
    setPopped(next)
    if (next.length === GOAL) {
      window.setTimeout(async () => {
        await cheer()
        onDone()
      }, 600)
    }
  }

  return (
    <div className="flex h-full flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <RoundButton label="Hear the sound again" onClick={() => void instructions()}>
          <SpeakerIcon className="size-9" />
        </RoundButton>
        <div className="flex gap-1.5" aria-label={`${popped.length} of ${GOAL} popped`}>
          {Array.from({ length: GOAL }, (_, i) => (
            <KiteShape
              key={i}
              letter={lesson.letter}
              className={`w-8 transition-opacity ${i < popped.length ? 'opacity-100' : 'opacity-30 grayscale'}`}
            />
          ))}
        </div>
      </div>

      <div className="relative w-full flex-1 overflow-hidden">
        {reduceMotion ? (
          <div className="grid h-full grid-cols-4 place-items-center gap-2">
            {kites.map((kite) => (
              <KiteButton key={kite.id} kite={kite} popped={popped.includes(kite.id)} wobble={wobble === kite.id} onTap={tap} />
            ))}
          </div>
        ) : (
          <AnimatePresence>
            {kites
              .filter((kite) => !popped.includes(kite.id))
              .map((kite) => (
                <motion.div
                  key={kite.id}
                  className="absolute w-[min(20vmin,7rem)]"
                  style={{ left: `${kite.x}%` }}
                  initial={{ top: '100%' }}
                  animate={{ top: '-40%' }}
                  exit={{ scale: 1.6, opacity: 0, transition: { duration: 0.3 } }}
                  transition={{ duration: kite.seconds, ease: 'linear' }}
                  onAnimationComplete={() => setKites((current) => current.filter((k) => k.id !== kite.id))}
                >
                  <KiteButton kite={kite} popped={false} wobble={wobble === kite.id} onTap={tap} />
                </motion.div>
              ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}

function KiteButton({ kite, popped, wobble, onTap }: { kite: Kite; popped: boolean; wobble: boolean; onTap: (k: Kite) => void }) {
  return (
    <motion.button
      type="button"
      onPointerDown={() => onTap(kite)}
      aria-label={`Kite with the letter ${kite.letter}`}
      animate={popped ? { scale: 0, opacity: 0 } : wobble ? { rotate: [0, -14, 14, -8, 8, 0] } : { rotate: [-5, 5, -5] }}
      transition={popped ? { duration: 0.3 } : wobble ? { duration: 0.5 } : { duration: 3, repeat: Infinity }}
      className="block w-full max-w-[7rem]"
    >
      <KiteShape letter={kite.letter} colours={kite.colours} className="w-full drop-shadow-[0_4px_0_rgba(36,50,74,0.15)]" />
    </motion.button>
  )
}

/** For "reduce motion": a still field of kites, five of them targets. */
function stillKites(letter: string, others: string[]): Kite[] {
  const letters = [...Array(GOAL).fill(letter), ...others.slice(0, 3)]
  return shuffle(letters).map((l, i) => ({
    id: i,
    letter: l,
    target: l === letter,
    x: 0,
    colours: MIXED_COLOURS[i % MIXED_COLOURS.length],
    seconds: 0,
  }))
}
