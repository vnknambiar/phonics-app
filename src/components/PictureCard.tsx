import { motion } from 'motion/react'
import { pictureFile } from '../content/words'
import { StarIcon } from './icons'

type PictureCardProps = {
  word: string
  onTap: () => void
  /** Found or correct: a green ring and a star. */
  found?: boolean
  /** Wrong answer: a gentle wobble. */
  wobble?: boolean
  className?: string
}

/** A big tappable picture. Its name is spoken by the game, not written. */
export function PictureCard({ word, onTap, found = false, wobble = false, className = '' }: PictureCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onTap}
      aria-label={word}
      whileTap={{ scale: 0.94 }}
      animate={wobble ? { rotate: [0, -8, 8, -5, 5, 0] } : { rotate: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative grid aspect-square place-items-center rounded-3xl bg-white p-[8%] shadow-[0_6px_0_rgba(36,50,74,0.14)] ${found ? 'ring-[6px] ring-parrot' : ''} ${className}`}
    >
      <img src={`${import.meta.env.BASE_URL}${pictureFile(word)}`} alt="" className="size-full object-contain" draggable={false} />
      {found && (
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-3 -right-3">
          <StarIcon className="size-11 text-mango drop-shadow-[0_2px_0_rgba(36,50,74,0.3)]" />
        </motion.span>
      )}
    </motion.button>
  )
}
