import { motion } from 'motion/react'
import { SKIN, SKIN_DARK, SLEEVE } from './colours'

const BEAT = { duration: 1.5, repeat: Infinity, ease: 'easeIn' as const }

/** t: drops fall from a tap while a finger taps the palm in time, "t, t, t". */
export function DrippingTap() {
  return (
    <svg viewBox="0 0 280 120" className="w-full max-w-md" aria-hidden="true">
      {/* the tap */}
      <rect x="10" y="20" width="14" height="28" rx="4" fill="#c9d2dd" />
      <path d="M22 28 H70 C82 28 88 36 88 48 V54 H74 V50 C74 45 71 42 66 42 H22 Z" fill="#a9b6c6" />
      <rect x="40" y="10" width="26" height="8" rx="4" fill="#4fb3f0" />
      {[0, 0.5, 1].map((delay) => (
        <motion.path
          key={delay}
          d="M81 58 C77 66 77 72 81 74 C85 72 85 66 81 58 Z"
          fill="#4fb3f0"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [0, 48], opacity: [1, 0] }}
          transition={{ ...BEAT, delay }}
        />
      ))}

      {/* an open palm, and a finger tapping it */}
      <rect x="236" y="70" width="34" height="22" rx="6" fill={SLEEVE} />
      <path d="M150 74 H236 V92 H156 C150 92 146 88 146 83 C146 78 148 74 150 74 Z" fill={SKIN} />
      <path d="M168 74 V92 M186 74 V92 M204 74 V92" stroke={SKIN_DARK} strokeWidth="1.2" opacity="0.5" />
      <motion.g animate={{ y: [0, 14, 0] }} transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="174" y="14" width="13" height="40" rx="6.5" fill={SKIN} />
        <rect x="170" y="40" width="40" height="18" rx="8" fill={SKIN_DARK} />
      </motion.g>
    </svg>
  )
}
