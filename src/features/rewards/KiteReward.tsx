import { motion } from 'motion/react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { BigButton } from '../../components/BigButton'
import { KiteShape } from '../../components/KiteShape'
import { StarIcon } from '../../components/icons'
import { letterSound, line } from '../../lib/clips'
import { markLetterDone } from '../../lib/progress'
import { playChime } from '../../lib/sfx'
import type { StepProps } from '../activities/types'

const SPARKLES = [
  [12, 20], [82, 14], [20, 70], [88, 62], [50, 6], [6, 44], [94, 38],
]

/** The end of a letter: its kite flies up into the sky and the letter is saved as done. */
export function KiteReward({ lesson, say, cheer }: StepProps) {
  const navigate = useNavigate()

  useEffect(() => {
    markLetterDone(lesson.letter)
    playChime()
    let active = true
    const celebrate = async () => {
      if (!(await say(line('newSoundLearned'))) || !active) return
      if (!(await cheer()) || !active) return
      void say(line('kiteFlying'))
    }
    void celebrate()
    return () => {
      active = false
    }
  }, [lesson.letter, say, cheer])

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-6 short:flex-row short:gap-10">
      {SPARKLES.map(([x, y], i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="absolute"
          style={{ left: `${x}%`, top: `${y}%` }}
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: [0, 1.2, 0.9], rotate: 180 }}
          transition={{ delay: 0.8 + i * 0.12, duration: 0.8 }}
        >
          <StarIcon className="size-8 text-mango" />
        </motion.span>
      ))}

      <motion.button
        type="button"
        onClick={() => void say(letterSound(lesson.letter, 'long'))}
        aria-label={`Your ${lesson.letter} kite. Tap to hear its sound.`}
        initial={{ y: '60dvh', rotate: -20 }}
        animate={{ y: 0, rotate: [-8, 8, -8] }}
        transition={{ y: { type: 'spring', stiffness: 40, damping: 12 }, rotate: { duration: 3, repeat: Infinity } }}
        className="w-[min(48vw,36dvh,16rem)] short:w-[min(24vw,40dvh)]"
      >
        <KiteShape letter={lesson.letter} className="w-full drop-shadow-[0_8px_0_rgba(36,50,74,0.15)]" />
      </motion.button>

      <BigButton
        label="Back to the map"
        icon={<KiteShape star className="h-[78%]" />}
        onClick={() => navigate('/map')}
        pulse
      />
    </div>
  )
}
