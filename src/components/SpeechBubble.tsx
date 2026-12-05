import { AnimatePresence, motion } from 'motion/react'

type SpeechBubbleProps = {
  text: string | null
  /** "center" sits above Mithu; "start" lines up with his left edge (Mithu in a corner). */
  align?: 'center' | 'start'
}

/**
 * Shows what Mithu is saying, for grown-ups and early readers.
 * Children hear the same words, so the bubble is a bonus, never required.
 */
export function SpeechBubble({ text, align = 'center' }: SpeechBubbleProps) {
  const position = align === 'center' ? 'inset-x-0 justify-center' : 'left-0 justify-start'
  const tail = align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-[min(11vmin,4rem)] -translate-x-1/2'
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute bottom-[82%] z-20 flex ${position}`}
    >
      <AnimatePresence mode="wait">
        {text && (
          <motion.p
            key={text}
            initial={{ opacity: 0, scale: 0.6, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="relative w-max max-w-[min(19rem,82vw)] shrink-0 rounded-3xl bg-white px-5 py-3 text-center text-[clamp(1.05rem,4.4vw,1.35rem)] leading-snug font-bold text-ink shadow-[0_6px_0_rgba(36,50,74,0.16)]"
          >
            {text}
            <span className={`absolute top-full ${tail} border-x-[12px] border-t-[14px] border-x-transparent border-t-white`} />
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
