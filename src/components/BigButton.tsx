import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type BigButtonProps = {
  label: string
  icon: ReactNode
  onClick: () => void
  /** Gently "breathe" to draw a child's eye to the next step. */
  pulse?: boolean
  className?: string
}

/**
 * The chunky main button. Big enough for small fingers (at least 80px tall),
 * with an icon so children who can't read yet still know what it does.
 */
export function BigButton({ label, icon, onClick, pulse = false, className = '' }: BigButtonProps) {
  return (
    <motion.div
      className={className}
      animate={pulse ? { scale: [1, 1.06, 1] } : { scale: 1 }}
      transition={pulse ? { duration: 1.1, repeat: Infinity, repeatDelay: 1.4 } : undefined}
    >
      <motion.button
        type="button"
        onClick={onClick}
        data-no-greet
        whileTap={{ y: 6, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 600, damping: 22 }}
        className="flex min-h-20 items-center gap-4 rounded-full bg-mango py-2.5 pr-9 pl-2.5 text-[clamp(1.6rem,6.5vw,2.4rem)] leading-none font-bold text-ink shadow-[0_8px_0_var(--color-mango-deep)] active:shadow-[0_2px_0_var(--color-mango-deep)]"
      >
        <span className="grid size-[clamp(3.6rem,13vw,4.6rem)] place-items-center rounded-full bg-ink text-mango">
          {icon}
        </span>
        {label}
      </motion.button>
    </motion.div>
  )
}
