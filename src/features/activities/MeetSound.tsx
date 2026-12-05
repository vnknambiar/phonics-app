import { motion, useAnimationControls } from 'motion/react'
import { useEffect, useState } from 'react'
import { KiteShape } from '../../components/KiteShape'
import { fromLine, line, modelSound } from '../../lib/clips'
import { ActionDemo } from './ActionDemo'
import { pause, type StepProps } from './types'

/**
 * Meet the sound: Priyanka says the sound, a moving picture shows the hand
 * action, and the child copies both. Once the introduction has finished,
 * the big letter plays its sound whenever it is tapped.
 */
export function MeetSound({ lesson, say, onDone }: StepProps) {
  const [showAction, setShowAction] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const bounce = useAnimationControls()

  useEffect(() => {
    let active = true
    const run = async () => {
      if (!(await say([line('meetNewSound'), line('letterSays'), ...modelSound(lesson)]))) return
      await pause(500)
      if (!active || !(await say([line('sayWithMe'), ...modelSound(lesson)]))) return
      await pause(1500) // time for the child to say it
      if (!active) return
      setShowAction(true)
      if (!(await say([line('doAction'), fromLine(lesson.action), ...modelSound(lesson)]))) return
      if (!active || !(await say(line('yourTurn')))) return
      await pause(2500)
      if (!active) return
      setIntroDone(true)
      onDone()
    }
    void run()
    return () => {
      active = false
    }
  }, [lesson, say, onDone])

  const tapLetter = () => {
    void bounce.start({ scale: [1, 1.12, 1], rotate: [0, -4, 4, 0], transition: { duration: 0.5 } })
    // During the introduction a tap just wiggles the kite, so Priyanka isn't cut off.
    if (introDone) void say(modelSound(lesson))
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 short:flex-row short:gap-10">
      <motion.button
        type="button"
        onClick={tapLetter}
        aria-label={`The letter ${lesson.letter}. Tap to hear its sound.`}
        animate={bounce}
        className="w-[min(46vw,34dvh,15rem)] short:w-[min(24vw,40dvh)]"
      >
        <KiteShape letter={lesson.letter} className="w-full drop-shadow-[0_6px_0_rgba(36,50,74,0.15)]" />
      </motion.button>

      <motion.div
        initial={false}
        animate={{ opacity: showAction ? 1 : 0, scale: showAction ? 1 : 0.9 }}
        className="w-[min(90vw,28rem)] rounded-3xl bg-white/80 p-3 short:w-[min(45vw,28rem)]"
        aria-hidden={!showAction}
      >
        <ActionDemo letter={lesson.letter} />
      </motion.div>
    </div>
  )
}
