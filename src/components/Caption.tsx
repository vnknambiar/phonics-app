import { AnimatePresence, motion } from 'motion/react'

/**
 * Priyanka's words, shown at the bottom of the screen while she speaks.
 * For grown-ups and early readers: children hear the same words.
 */
export function Caption({ text, avoidCorners = false }: { text: string | null; avoidCorners?: boolean }) {
  // In lessons Mithu sits in one bottom corner and the Next arrow in the other.
  const sides = avoidCorners ? 'px-[min(24vmin,9rem)]' : 'px-4'
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),0.75rem)] z-30 flex justify-center ${sides}`}
    >
      <AnimatePresence mode="wait">
        {text && (
          <motion.p
            key={text}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            className="max-w-[min(34rem,92vw)] rounded-2xl bg-white/95 px-5 py-2.5 text-center text-[clamp(1.05rem,4.2vw,1.35rem)] leading-snug font-bold text-ink shadow-[0_5px_0_rgba(36,50,74,0.16)]"
          >
            {text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
