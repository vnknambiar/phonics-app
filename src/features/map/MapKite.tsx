import { motion } from 'motion/react'
import { KiteShape } from '../../components/KiteShape'
import { StarIcon } from '../../components/icons'
import type { KiteState } from '../../lib/progress'

type MapKiteProps = {
  letter?: string
  star?: boolean
  state: KiteState
  label: string
  x: number
  y: number
  onTap: () => void
  big?: boolean
}

const STATE_WORDS: Record<KiteState, string> = {
  done: 'finished',
  next: 'play now',
  locked: 'not yet',
  soon: 'coming soon',
}

/** One kite on the learning map. Bright when it can be played, pale when it can't yet. */
export function MapKite({ letter, star = false, state, label, x, y, onTap, big = false }: MapKiteProps) {
  const playable = state === 'done' || state === 'next'
  return (
    <motion.button
      type="button"
      onClick={onTap}
      aria-label={`${label}: ${STATE_WORDS[state]}`}
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${big ? 'w-[clamp(4.5rem,19vmin,8rem)]' : 'w-[clamp(4rem,16vmin,7rem)]'}`}
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={state === 'next' ? { scale: [1, 1.1, 1], rotate: [-4, 4, -4] } : { rotate: [-2, 2, -2] }}
      transition={{ duration: state === 'next' ? 1.6 : 5, repeat: Infinity, ease: 'easeInOut' }}
      whileTap={{ scale: 0.9 }}
    >
      {state === 'next' && (
        <span aria-hidden="true" className="absolute inset-[-18%] rounded-full bg-white/50 blur-md" />
      )}
      <KiteShape
        letter={letter}
        star={star}
        className={`relative w-full drop-shadow-[0_5px_0_rgba(36,50,74,0.18)] ${playable ? '' : 'opacity-55 grayscale-[85%]'}`}
      />
      {state === 'done' && (
        <StarIcon className="absolute -top-1 -right-2 size-[42%] text-mango drop-shadow-[0_2px_0_rgba(36,50,74,0.3)]" />
      )}
    </motion.button>
  )
}
