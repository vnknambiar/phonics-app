import { motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { KITE_COLOURS } from '../../components/kitePalette'
import { fromLine, letterSound, line } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import { splitStoryLine } from './storyText'
import { pause, type StepProps } from './types'

/**
 * Story time: Priyanka reads the three-line story one line at a time.
 * After each line, the letter shines at the start of words, and the child taps
 * each one to hear its sound. When all are found, the next line begins.
 */
export function StoryTime({ lesson, say, cheer, onDone }: StepProps) {
  const lines = lesson.story.lines
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<'reading' | 'tapping' | 'finished'>('reading')
  const [tapped, setTapped] = useState<number[]>([])
  const tokens = useMemo(() => splitStoryLine(lines[index].text, lesson.letter), [lines, index, lesson.letter])
  const targetCount = tokens.filter((t) => t.target).length
  const colour = KITE_COLOURS[lesson.letter]?.right ?? '#d9376e'

  useEffect(() => {
    let active = true
    const read = async () => {
      setTapped([])
      setPhase('reading')
      const clips = index === 0 ? [line('storyTime'), fromLine(lines[0])] : [fromLine(lines[index])]
      if (await say(clips)) {
        if (active) setPhase('tapping')
      }
    }
    void read()
    return () => {
      active = false
    }
  }, [index, lines, say])

  const finishLine = async () => {
    await pause(900)
    if (index + 1 < lines.length) {
      setIndex(index + 1)
    } else {
      setPhase('finished')
      await cheer()
      onDone()
    }
  }

  const tapWord = (i: number) => {
    if (phase !== 'tapping' || tapped.includes(i)) return
    playPop(1.2 + tapped.length * 0.08)
    const next = [...tapped, i]
    setTapped(next)
    void say(letterSound(lesson.letter, 'short'))
    if (next.length >= targetCount) {
      setPhase('reading')
      void finishLine()
    }
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 short:flex-row short:gap-8">
      <img
        src={`${import.meta.env.BASE_URL}${lesson.story.image}`}
        alt=""
        className="max-h-[34dvh] w-[min(88vw,30rem)] rounded-3xl object-contain shadow-[0_6px_0_rgba(36,50,74,0.12)] short:max-h-[60dvh] short:w-[min(42vw,30rem)]"
      />

      <div className="flex w-[min(92vw,34rem)] flex-col items-center gap-3">
        <p className="flex flex-wrap justify-center gap-x-[0.35em] gap-y-1 rounded-3xl bg-white/90 px-4 py-3 text-center text-[clamp(1.6rem,6.5vw,2.6rem)] leading-tight font-bold text-ink short:text-[clamp(1.3rem,6dvh,2rem)]">
          {tokens.map((token, i) =>
            token.target ? (
              <button
                key={i}
                type="button"
                onClick={() => tapWord(i)}
                disabled={phase !== 'tapping'}
                aria-label={`${token.first}${token.rest}: tap to hear ${lesson.letter}`}
                className="rounded-xl"
              >
                {token.before}
                <motion.span
                  className="inline-block"
                  style={{ color: tapped.includes(i) ? '#2fb36b' : colour }}
                  animate={
                    phase === 'tapping' && !tapped.includes(i)
                      ? { scale: [1, 1.3, 1], textShadow: ['0 0 0px #ffc93c', '0 0 14px #ffc93c', '0 0 0px #ffc93c'] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 1.1, repeat: phase === 'tapping' && !tapped.includes(i) ? Infinity : 0 }}
                >
                  {token.first}
                </motion.span>
                {token.rest}
              </button>
            ) : (
              <span key={i}>
                {token.before}
                {token.first}
                {token.rest}
              </span>
            ),
          )}
        </p>
        <div className="flex gap-2" aria-label={`Line ${index + 1} of ${lines.length}`}>
          {lines.map((_, i) => (
            <span key={i} className={`size-3 rounded-full ${i <= index ? 'bg-ink/70' : 'bg-white/80'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
