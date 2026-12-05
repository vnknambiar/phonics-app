import { motion } from 'motion/react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { KiteShape } from '../../components/KiteShape'
import { ArrowIcon } from '../../components/icons'
import { PictureCard } from '../../components/PictureCard'
import { hasPicture } from '../../content/words'
import { letterSound, line, word as wordClip } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import type { Say } from './types'
import { pictureChoices } from './wordPlans'

type BlendRoundProps = {
  word: string
  say: Say
  /** The first round explains what to do; later rounds just begin. */
  first: boolean
  onDone: () => void
}

/**
 * Blend It: the child taps each letter kite to hear its sound, then slides a
 * finger along the arrow to run the sounds together into the word.
 * If the word has a picture, they then find it among three.
 */
export function BlendRound({ word, say, first, onDone }: BlendRoundProps) {
  const letters = [...word]
  const [tapped, setTapped] = useState(0)
  const [phase, setPhase] = useState<'tap' | 'slide' | 'find' | 'done'>('tap')
  const [lit, setLit] = useState(-1)
  const [wobble, setWobble] = useState<string | null>(null)
  const [choices] = useState(() => pictureChoices(word))
  const slide = useRef({ down: false, reached: -1, finished: false })

  useEffect(() => {
    if (first) void say(line('blendIntro'))
  }, [first, say])

  const tapKite = (i: number) => {
    if (phase !== 'tap' || i !== tapped) return
    playPop(1.2 + i * 0.1)
    const next = i + 1
    setTapped(next)
    if (next < letters.length) {
      void say(letterSound(letters[i]))
    } else {
      setPhase('slide')
      void say(first ? [letterSound(letters[i]), line('blendSlide')] : letterSound(letters[i]))
    }
  }

  const finish = async () => {
    if (slide.current.finished) return
    slide.current.finished = true
    setLit(-1)
    await say(wordClip(word))
    if (hasPicture(word)) {
      setPhase('find')
      void say(line('whichPicture'))
    } else {
      setPhase('done')
      await say(line('youReadIt'))
      onDone()
    }
  }

  /** A tap on the arrow without sliding blends the sounds automatically. */
  const autoBlend = async () => {
    slide.current.finished = true
    for (let i = 0; i < letters.length; i++) setTimeout(() => setLit(i), i * 450)
    await say(letters.map((l) => letterSound(l)))
    slide.current.finished = false
    await finish()
  }

  const handleSlide = (event: PointerEvent<HTMLDivElement>, kind: 'down' | 'move' | 'up') => {
    if (phase !== 'slide') return
    const state = slide.current
    const box = event.currentTarget.getBoundingClientRect()
    const fraction = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width))
    if (kind === 'down') {
      event.currentTarget.setPointerCapture(event.pointerId)
      state.down = true
    }
    if (kind === 'up') {
      state.down = false
      if (state.finished) return
      // Letting go finishes the word: sounds already passed blend straight into it,
      // and a quick tap plays the whole blend for the child.
      if (state.reached === letters.length - 1) void finish()
      else void autoBlend()
      return
    }
    if (!state.down || state.finished) return
    const index = Math.min(letters.length - 1, Math.floor(fraction * letters.length))
    if (index > state.reached) {
      state.reached = index
      setLit(index)
      void say(letterSound(letters[index]))
    }
    if (fraction > 0.94 && state.reached === letters.length - 1) void finish()
  }

  const tapPicture = async (picture: string) => {
    if (phase !== 'find') return
    if (picture !== word) {
      setWobble(picture)
      window.setTimeout(() => setWobble(null), 500)
      await say(wordClip(picture))
      return
    }
    setPhase('done')
    playPop(1.4)
    await say(line('youReadIt'))
    onDone()
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex gap-[min(3vw,1rem)]">
        {letters.map((letter, i) => (
          <motion.button
            key={i}
            type="button"
            onClick={() => tapKite(i)}
            aria-label={`Letter ${letter}`}
            animate={
              lit === i
                ? { scale: 1.2, y: -10 }
                : phase === 'tap' && i === tapped
                  ? { scale: [1, 1.1, 1] }
                  : { scale: 1, y: 0 }
            }
            transition={phase === 'tap' && i === tapped ? { duration: 1, repeat: Infinity } : { duration: 0.2 }}
            className={`w-[min(20vw,16dvh,7.5rem)] ${phase === 'tap' && i > tapped ? 'opacity-60' : ''}`}
          >
            <KiteShape letter={letter} className="w-full drop-shadow-[0_5px_0_rgba(36,50,74,0.15)]" />
          </motion.button>
        ))}
      </div>

      {(phase === 'slide' || (phase === 'done' && !hasPicture(word))) && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Slide along the arrow to blend the sounds"
          onPointerDown={(e) => handleSlide(e, 'down')}
          onPointerMove={(e) => handleSlide(e, 'move')}
          onPointerUp={(e) => handleSlide(e, 'up')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') void autoBlend()
          }}
          className="relative flex h-20 w-[min(88vw,32rem)] touch-none items-center rounded-full bg-white/90 px-4 shadow-[0_5px_0_rgba(36,50,74,0.12)]"
        >
          <div className="h-3 flex-1 rounded-full bg-mango/70" />
          <ArrowIcon className="size-12 text-ink" />
          {phase === 'slide' && (
            <motion.span
              aria-hidden="true"
              className="absolute top-1/2 left-4 size-10 -translate-y-1/2 rounded-full border-4 border-white bg-hibiscus/80"
              animate={{ x: ['0%', '700%'], opacity: [1, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.6 }}
            />
          )}
        </div>
      )}

      {phase === 'find' || (phase === 'done' && hasPicture(word)) ? (
        <div className="flex gap-[min(4vw,1.25rem)]">
          {choices.map((picture) => (
            <PictureCard
              key={picture}
              word={picture}
              found={phase === 'done' && picture === word}
              wobble={wobble === picture}
              onTap={() => void tapPicture(picture)}
              className="w-[min(27vw,20dvh,9rem)]"
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
