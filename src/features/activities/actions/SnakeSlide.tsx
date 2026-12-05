import { motion } from 'motion/react'
import { SKIN, SKIN_DARK, SLEEVE } from './colours'

/** s: a hand slides forward in an s-shaped wave, like a snake. */
export function SnakeSlide() {
  const wave = 'M20 60 C45 20, 70 20, 95 60 S145 100, 170 60 S220 20, 245 60'
  return (
    <svg viewBox="0 0 280 120" className="w-full max-w-md" aria-hidden="true">
      <path d={wave} fill="none" stroke="#24324a" strokeOpacity="0.25" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
      <motion.g
        animate={{
          x: [0, 37, 75, 112, 150, 187, 225],
          y: [0, -28, 0, 28, 0, -28, 0],
          rotate: [-40, 0, 40, 0, -40, 0, 40],
        }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
      >
        <g transform="translate(20 60)">
          <rect x="-46" y="-11" width="26" height="22" rx="6" fill={SLEEVE} />
          {/* flat hand, fingers together, pointing forward like a snake's head */}
          <path d="M-22 -10 H6 C16 -10 22 -5 22 0 C22 5 16 10 6 10 H-22 Z" fill={SKIN} />
          <path d="M-14 10 C-10 16 -2 17 2 12" fill={SKIN} />
          <path d="M-2 -10 V10 M6 -9 V9" stroke={SKIN_DARK} strokeWidth="1.2" opacity="0.6" />
          <circle cx="14" cy="-3" r="1.8" fill="#24324a" />
        </g>
      </motion.g>
    </svg>
  )
}
