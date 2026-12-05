import { motion } from 'motion/react'
import { SKIN, SKIN_DARK, SLEEVE } from './colours'

/** i: fingers scratch an itchy arm, "i, i, i, itchy!". */
export function ItchyArm() {
  return (
    <svg viewBox="0 0 280 120" className="w-full max-w-md" aria-hidden="true">
      {/* the itchy arm */}
      <rect x="30" y="70" width="200" height="28" rx="14" fill={SKIN} />
      <rect x="224" y="66" width="46" height="36" rx="10" fill={SLEEVE} />
      <motion.g
        stroke="#e8413c"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      >
        <path d="M100 112 l5 -7 l5 7 l5 -7" />
        <path d="M150 112 l5 -7 l5 7 l5 -7" />
        <path d="M118 54 l4 -6 l4 6" />
      </motion.g>

      {/* the scratching hand, going back and forth */}
      <motion.g
        animate={{ x: [-18, 18, -18] }}
        transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="112" y="10" width="44" height="30" rx="12" fill={SKIN_DARK} />
        {[114, 126, 138, 150].map((x) => (
          <rect key={x} x={x} y="34" width="9" height="34" rx="4.5" fill={SKIN_DARK} />
        ))}
      </motion.g>
    </svg>
  )
}
