import { motion, useAnimationControls } from 'motion/react'
import { useEffect } from 'react'
import { playPop } from '../../lib/sfx'

const WORDS = ['Smile', 'and', 'Spell']
const LETTER_COLOURS = [
  'var(--color-mango)',
  'var(--color-hibiscus-light)',
  'var(--color-peacock-light)',
  'var(--color-parrot)',
  'var(--color-beak)',
]

/**
 * The app name as chunky sticker letters that drop in one by one.
 * Every letter bounces and pops when tapped.
 */
export function BouncyTitle() {
  let letterIndex = 0

  return (
    <h1 aria-label="Smile and Spell with Priyanka" className="flex flex-col items-center">
      <span
        aria-hidden="true"
        className="sticker-text flex flex-wrap items-end justify-center gap-x-[0.28em] text-[clamp(2.9rem,13vw,6.25rem)] leading-[1.05] font-bold short:text-[clamp(2.4rem,12dvh,4.25rem)]"
      >
        {WORDS.map((word) => (
          <span key={word} className={word === 'and' ? 'mb-[0.14em] flex text-[0.6em]' : 'flex'}>
            {[...word].map((char) => {
              const index = letterIndex++
              return <Letter key={index} char={char} index={index} />
            })}
          </span>
        ))}
      </span>

      <motion.span
        aria-hidden="true"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: -2 }}
        transition={{ delay: 0.95, type: 'spring', stiffness: 320, damping: 13 }}
        className="mt-[0.35em] inline-block bg-hibiscus px-[1.3em] pt-[0.15em] pb-[0.25em] text-[clamp(1.3rem,5.8vw,2.3rem)] font-bold text-white [clip-path:polygon(0_0,100%_0,95%_50%,100%_100%,0_100%,5%_50%)] short:text-[clamp(1.1rem,5.5dvh,1.7rem)]"
      >
        with Priyanka
      </motion.span>
    </h1>
  )
}

function Letter({ char, index }: { char: string; index: number }) {
  const controls = useAnimationControls()

  // Drop in when the screen opens, one letter after another.
  useEffect(() => {
    void controls.start({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 420, damping: 14, delay: 0.15 + index * 0.05 },
    })
  }, [controls, index])

  const bounce = () => {
    playPop(1 + (index % 7) * 0.12)
    void controls.start({
      y: [0, -22, 0],
      rotate: [0, index % 2 === 0 ? -10 : 10, 0],
      scale: [1, 1.15, 1],
      transition: { duration: 0.45 },
    })
  }

  return (
    <motion.span
      initial={{ y: -70, opacity: 0, scale: 0.5 }}
      animate={controls}
      onPointerDown={bounce}
      className="inline-block"
      style={{ color: LETTER_COLOURS[index % LETTER_COLOURS.length] }}
    >
      {char}
    </motion.span>
  )
}
