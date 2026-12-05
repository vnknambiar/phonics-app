import { motion } from 'motion/react'
import { SKIN, SKIN_DARK, SLEEVE } from './colours'

/** n: a finger touches the nose while it hums and buzzes, "nnnn". */
export function HummingNose() {
  return (
    <svg viewBox="0 0 280 120" className="w-full max-w-md" aria-hidden="true">
      {/* a face, side on, with a big nose */}
      <circle cx="96" cy="60" r="52" fill="#f2c9a0" />
      <path d="M48 40 C50 8 140 4 146 36 C126 22 70 20 48 40 Z" fill="#3a2a20" />
      <circle cx="112" cy="50" r="5" fill="#24324a" />
      <path d="M140 52 C156 66 158 76 146 80 C140 82 136 80 134 78" fill="#e8956a" />
      <path d="M118 96 Q130 100 138 94" fill="none" stroke="#b5653f" strokeWidth="3" strokeLinecap="round" />

      {/* buzzing lines around the nose */}
      {[0, 0.25, 0.5].map((delay, i) => (
        <motion.path
          key={i}
          d={`M${166 + i * 12} ${50 - i * 6} q8 20 0 40`}
          fill="none"
          stroke="#ffc93c"
          strokeWidth="4"
          strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], x: [0, 4, 8] }}
          transition={{ duration: 1, repeat: Infinity, delay }}
        />
      ))}

      {/* a finger resting on the nose */}
      <motion.g animate={{ x: [0, -3, 0] }} transition={{ duration: 0.25, repeat: Infinity }}>
        <rect x="150" y="62" width="70" height="13" rx="6.5" fill={SKIN} />
        <rect x="196" y="58" width="46" height="34" rx="12" fill={SKIN_DARK} />
        <rect x="240" y="60" width="32" height="30" rx="8" fill={SLEEVE} />
      </motion.g>
    </svg>
  )
}
