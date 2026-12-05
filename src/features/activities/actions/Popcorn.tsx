import { motion } from 'motion/react'
import { SKIN, SLEEVE } from './colours'

const FINGERS = [112, 128, 144, 160]
const KERNELS = [
  [92, 22],
  [140, 8],
  [186, 22],
  [116, 12],
  [166, 10],
]
const LOOP = { duration: 1.2, repeat: Infinity, ease: 'easeOut' as const }

/** p: a closed hand pops open, like popcorn bursting, "p, p, p". */
export function Popcorn() {
  return (
    <svg viewBox="0 0 280 120" className="w-full max-w-md" aria-hidden="true">
      {KERNELS.map(([x, y], i) => (
        <motion.g
          key={i}
          style={{ originX: 0.5, originY: 0.5 }}
          animate={{ scale: [0, 0, 1.2, 1, 0], y: [20, 20, 0, -4, -6] }}
          transition={{ ...LOOP, times: [0, 0.3, 0.45, 0.8, 1], delay: i * 0.04 }}
        >
          <circle cx={x} cy={y + 8} r="7" fill="#fff8e1" />
          <circle cx={x + 6} cy={y + 5} r="6" fill="#fff8e1" />
          <circle cx={x + 2} cy={y + 13} r="5" fill="#ffe9a8" />
        </motion.g>
      ))}

      {/* fingers spring open from the palm, then close again */}
      {FINGERS.map((x) => (
        <motion.rect
          key={x}
          x={x}
          y="40"
          width="13"
          height="38"
          rx="6.5"
          fill={SKIN}
          style={{ originX: 0.5, originY: 1 }}
          animate={{ scaleY: [0.35, 0.35, 1, 1, 0.35] }}
          transition={{ ...LOOP, times: [0, 0.3, 0.42, 0.8, 1] }}
        />
      ))}
      <rect x="104" y="70" width="76" height="34" rx="14" fill={SKIN} />
      <rect x="182" y="70" width="18" height="26" rx="8" fill={SKIN} transform="rotate(-30 190 84)" />
      <rect x="118" y="102" width="50" height="16" rx="5" fill={SLEEVE} />
    </svg>
  )
}
