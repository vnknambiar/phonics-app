import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type RoundButtonProps = {
  label: string
  onClick: () => void
  children: ReactNode
  /** "light" for white buttons on the sky, "mango" for the main yellow. */
  tone?: 'light' | 'mango'
  className?: string
}

/** A round icon button, at least 64px across for small fingers. */
export function RoundButton({ label, onClick, children, tone = 'light', className = '' }: RoundButtonProps) {
  const colours =
    tone === 'mango'
      ? 'bg-mango text-ink shadow-[0_6px_0_var(--color-mango-deep)]'
      : 'bg-white text-ink shadow-[0_6px_0_rgba(36,50,74,0.18)]'
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileTap={{ y: 4, scale: 0.95 }}
      className={`grid size-16 place-items-center rounded-full ${colours} ${className}`}
    >
      {children}
    </motion.button>
  )
}
