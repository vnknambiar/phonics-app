import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { StepDots } from '../features/lesson/StepDots'
import { Caption } from './Caption'
import { ArrowIcon, HomeIcon } from './icons'
import { Mascot } from './Mascot'
import { RoundButton } from './RoundButton'
import { SkyScene } from './SkyScene'
import { SpeechBubble } from './SpeechBubble'

type PlayLayoutProps = {
  /** Progress dots: how many steps, and which one is showing. */
  steps: { count: number; current: number }
  onHome: () => void
  /** From useVoice(): what Priyanka and Mithu are saying. */
  caption: string | null
  mithuLine: string | null
  mithuTalking: boolean
  /** Add 1 to make Mithu hop. */
  cheers: number
  /** Show the yellow Next arrow. */
  onNext?: () => void
  children: ReactNode
}

/**
 * The frame around lessons and the quiz: a home button and progress dots
 * at the top, Mithu in the bottom corner, Priyanka's caption, and the Next arrow.
 */
export function PlayLayout(props: PlayLayoutProps) {
  const { steps, onHome, caption, mithuLine, mithuTalking, cheers, onNext, children } = props
  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <SkyScene />

      <div className="relative z-10 flex h-full flex-col">
        <header className="flex items-center gap-4 px-4 pt-[max(env(safe-area-inset-top),0.75rem)]">
          <RoundButton label="Back to the map" onClick={onHome}>
            <HomeIcon className="size-9" />
          </RoundButton>
          <StepDots count={steps.count} current={steps.current} />
        </header>

        <section className="min-h-0 flex-1 px-3 pt-2 pb-[min(24vmin,9rem)]">{children}</section>
      </div>

      {/* Mithu keeps the child company in the corner and cheers them on. */}
      <div className="pointer-events-none fixed bottom-[max(env(safe-area-inset-bottom),0.5rem)] left-2 z-20 w-[min(21vmin,8rem)]">
        <SpeechBubble text={mithuLine} align="start" />
        <Mascot talking={mithuTalking} cheer={cheers} className="w-full" />
      </div>

      {onNext && (
        <motion.div
          className="fixed right-3 bottom-[max(env(safe-area-inset-bottom),0.75rem)] z-30"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <RoundButton label="Next" tone="mango" onClick={onNext} className="size-[min(22vmin,6.5rem)]">
            <ArrowIcon className="size-[55%]" />
          </RoundButton>
        </motion.div>
      )}

      <Caption text={caption} avoidCorners />
    </main>
  )
}
