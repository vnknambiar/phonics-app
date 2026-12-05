import { motion, useAnimationControls } from 'motion/react'
import { useEffect } from 'react'

/**
 * Mithu, the app's parrot friend. An original character drawn for this app.
 * Inspired by the rose-ringed parakeet: green feathers, red hooked beak.
 */

const COLOURS = {
  body: '#2fb36b',
  bodyDeep: '#1e8a50',
  belly: '#c4ec84',
  beak: '#ff6b4a',
  beakDeep: '#c94a33',
  ink: '#24324a',
  cheek: '#ff8fb1',
  tail: '#1f7fb8',
  feet: '#ff9f6e',
}

type MascotProps = {
  /** True while Mithu is speaking: the beak opens and the wings flap. */
  talking?: boolean
  /** Add 1 to this number to make Mithu hop for joy. */
  cheer?: number
  className?: string
}

export function Mascot({ talking = false, cheer = 0, className }: MascotProps) {
  const hop = useAnimationControls()

  useEffect(() => {
    if (cheer === 0) return
    void hop.start({
      y: [0, -34, 0, -12, 0],
      rotate: [0, -6, 6, -3, 0],
      transition: { duration: 0.8, ease: 'easeOut' },
    })
  }, [cheer, hop])

  const flap = talking
    ? { animate: { rotate: [0, 16, 0] }, transition: { duration: 0.45, repeat: Infinity } }
    : { animate: { rotate: 0 }, transition: { duration: 0.3 } }

  return (
    <motion.svg
      viewBox="0 0 240 270"
      className={className}
      role="img"
      aria-label="Mithu the parrot"
      animate={hop}
    >
      {/* soft shadow on the ground */}
      <ellipse cx="120" cy="258" rx="62" ry="8" fill={COLOURS.ink} opacity="0.12" />

      {/* gentle breathing bob */}
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* tail feathers */}
        <ellipse cx="102" cy="228" rx="12" ry="26" fill={COLOURS.tail} transform="rotate(24 102 228)" />
        <ellipse cx="138" cy="228" rx="12" ry="26" fill={COLOURS.tail} transform="rotate(-24 138 228)" />
        <ellipse cx="120" cy="234" rx="13" ry="28" fill={COLOURS.bodyDeep} />

        {/* feet */}
        <ellipse cx="100" cy="226" rx="11" ry="7" fill={COLOURS.feet} />
        <ellipse cx="140" cy="226" rx="11" ry="7" fill={COLOURS.feet} />

        {/* crest feathers */}
        <path d="M112 62 C104 42 92 34 82 36 C92 44 99 54 104 66 Z" fill={COLOURS.bodyDeep} />
        <path d="M117 60 C114 38 120 22 130 16 C128 32 128 46 127 60 Z" fill={COLOURS.body} />
        <path d="M128 64 C136 46 148 40 158 42 C148 48 142 56 137 68 Z" fill={COLOURS.bodyDeep} />

        {/* round body */}
        <ellipse cx="120" cy="142" rx="82" ry="86" fill={COLOURS.body} />

        {/* soft belly */}
        <ellipse cx="120" cy="174" rx="52" ry="50" fill={COLOURS.belly} />

        {/* wings */}
        <motion.g style={{ originX: 0.85, originY: 0.08 }} {...flap}>
          <path d="M60 116 C28 130 20 182 44 210 C58 190 68 152 66 120 Z" fill={COLOURS.bodyDeep} />
          <path d="M44 210 C36 196 34 182 38 170 C46 184 50 198 44 210 Z" fill={COLOURS.tail} />
        </motion.g>
        <motion.g
          style={{ originX: 0.15, originY: 0.08 }}
          animate={talking ? { rotate: [0, -16, 0] } : { rotate: 0 }}
          transition={flap.transition}
        >
          <path d="M180 116 C212 130 220 182 196 210 C182 190 172 152 174 120 Z" fill={COLOURS.bodyDeep} />
          <path d="M196 210 C204 196 206 182 202 170 C194 184 190 198 196 210 Z" fill={COLOURS.tail} />
        </motion.g>

        {/* rosy cheeks */}
        <ellipse cx="70" cy="140" rx="14" ry="9" fill={COLOURS.cheek} opacity="0.75" />
        <ellipse cx="170" cy="140" rx="14" ry="9" fill={COLOURS.cheek} opacity="0.75" />

        {/* eyes that blink every few seconds */}
        <motion.g
          style={{ originY: 0.5 }}
          animate={{ scaleY: [1, 1, 0.1, 1] }}
          transition={{ duration: 4.2, times: [0, 0.93, 0.96, 1], repeat: Infinity }}
        >
          <circle cx="92" cy="110" r="20" fill="#fff" />
          <circle cx="148" cy="110" r="20" fill="#fff" />
          <circle cx="95" cy="113" r="12" fill={COLOURS.ink} />
          <circle cx="145" cy="113" r="12" fill={COLOURS.ink} />
          <circle cx="90" cy="107" r="4.5" fill="#fff" />
          <circle cx="140" cy="107" r="4.5" fill="#fff" />
          <circle cx="99" cy="118" r="2" fill="#fff" />
          <circle cx="149" cy="118" r="2" fill="#fff" />
        </motion.g>

        {/* lower beak drops open while talking */}
        <motion.path
          d="M108 146 Q120 172 132 146 Z"
          fill={COLOURS.beakDeep}
          animate={talking ? { y: [0, 9, 0] } : { y: 0 }}
          transition={talking ? { duration: 0.28, repeat: Infinity } : { duration: 0.2 }}
        />
        {/* upper hooked beak */}
        <path d="M100 131 C100 121 140 121 140 131 C140 146 131 158 120 168 C109 158 100 146 100 131 Z" fill={COLOURS.beak} />
        <path d="M120 168 C131 158 140 146 140 131 C140 128 139 126 137 124 C136 142 129 156 120 168 Z" fill={COLOURS.beakDeep} opacity="0.35" />
        <ellipse cx="111" cy="129" rx="6" ry="3.5" fill="#ff9a80" />
      </motion.g>
    </motion.svg>
  )
}
