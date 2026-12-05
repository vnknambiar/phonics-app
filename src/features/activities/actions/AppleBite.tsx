import { motion } from 'motion/react'
import { useId } from 'react'

const BITES = [
  [216, 38],
  [226, 62],
  [214, 86],
]
const LOOP = { duration: 3.6, repeat: Infinity, repeatDelay: 0.4 }

/** a: a wide-open mouth takes three bites out of an apple, "a, a, a". */
export function AppleBite() {
  const mask = useId()
  return (
    <svg viewBox="0 0 280 120" className="w-full max-w-md" aria-hidden="true">
      <defs>
        <mask id={mask}>
          <rect width="280" height="120" fill="#fff" />
          {BITES.map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              fill="#000"
              animate={{ r: [0, 0, 14, 14, 0] }}
              transition={{ ...LOOP, times: [0, 0.12 + i * 0.25, 0.18 + i * 0.25, 0.94, 1] }}
            />
          ))}
        </mask>
      </defs>

      {/* the open mouth, opening wide on each bite */}
      <motion.g
        style={{ originX: 0.5, originY: 0.5 }}
        animate={{ scaleY: [1, 0.35, 1, 0.35, 1, 0.35, 1] }}
        transition={{ ...LOOP, times: [0, 0.14, 0.22, 0.39, 0.47, 0.64, 0.72] }}
      >
        <ellipse cx="84" cy="60" rx="40" ry="34" fill="#9b2c3a" />
        <rect x="58" y="28" width="52" height="12" rx="5" fill="#fff" />
        <ellipse cx="84" cy="80" rx="22" ry="10" fill="#ff7a8a" />
      </motion.g>

      <g mask={`url(#${mask})`}>
        <path d="M190 34 C178 24 150 30 150 60 C150 90 170 104 190 96 C210 104 232 90 232 60 C232 30 204 24 190 34 Z" fill="#e8413c" />
        <path d="M190 34 C188 26 190 18 196 12" fill="none" stroke="#7a4a24" strokeWidth="5" strokeLinecap="round" />
        <path d="M194 22 C202 12 216 12 222 18 C214 26 202 28 194 22 Z" fill="#5cbf4a" />
      </g>
    </svg>
  )
}
