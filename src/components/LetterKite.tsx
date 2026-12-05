import { motion, useAnimationControls } from 'motion/react'
import { playPop } from '../lib/sfx'
import { KiteShape } from './KiteShape'

type LetterKiteProps = {
  letter: string
  /** Seconds to wait before this kite starts swaying, so kites move out of step. */
  delay?: number
  className?: string
}

/** A decorative kite in the sky. Tap it and it twirls. */
export function LetterKite({ letter, delay = 0, className = '' }: LetterKiteProps) {
  const twirl = useAnimationControls()

  const handleTap = () => {
    playPop(1.35)
    void twirl.start({
      rotate: [0, -20, 360],
      scale: [1, 1.2, 1],
      transition: { duration: 0.7, ease: 'easeInOut' },
    })
  }

  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{ rotate: [-6, 6, -6], y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <motion.button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onPointerDown={handleTap}
        animate={twirl}
        className="block w-full"
      >
        <KiteShape letter={letter} className="w-full drop-shadow-[0_4px_0_rgba(36,50,74,0.15)]" />
      </motion.button>
    </motion.div>
  )
}
