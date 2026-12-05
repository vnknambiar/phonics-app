import { motion } from 'motion/react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { BigButton } from '../../components/BigButton'
import { KiteShape } from '../../components/KiteShape'
import { LEVEL_1 } from '../../content/level1'
import { line } from '../../lib/clips'
import { playChime } from '../../lib/sfx'
import type { Say } from '../activities/types'

type QuizCertificateProps = {
  say: Say
  cheer: () => Promise<boolean>
}

/** The end of Level 1: all six kites fly together and the child gets a certificate. */
export function QuizCertificate({ say, cheer }: QuizCertificateProps) {
  const navigate = useNavigate()

  useEffect(() => {
    playChime()
    let active = true
    const celebrate = async () => {
      if (!(await say(line('quizDone'))) || !active) return
      void cheer()
    }
    void celebrate()
    return () => {
      active = false
    }
  }, [say, cheer])

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex items-end justify-center gap-[min(2vw,0.75rem)]">
        {LEVEL_1.map((lesson, i) => (
          <motion.div
            key={lesson.letter}
            initial={{ y: '50dvh', rotate: -20 }}
            animate={{ y: [0, -14, 0][i % 3], rotate: [-6, 6, -6] }}
            transition={{
              y: { type: 'spring', stiffness: 45, damping: 11, delay: i * 0.15 },
              rotate: { duration: 3, repeat: Infinity, delay: i * 0.2 },
            }}
            className="w-[min(13vw,11dvh,5rem)]"
            style={{ marginBottom: `${Math.abs(2.5 - i) * -6 + 18}px` }}
          >
            <KiteShape letter={lesson.letter} className="w-full drop-shadow-[0_4px_0_rgba(36,50,74,0.15)]" />
          </motion.div>
        ))}
      </div>

      <motion.section
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 14 }}
        className="rounded-[2rem] border-8 border-mango bg-white px-6 py-4 text-center text-ink shadow-[0_6px_0_rgba(36,50,74,0.15)]"
      >
        <h2 className="text-[clamp(1.8rem,7vw,2.8rem)] leading-tight font-bold">Level 1 done!</h2>
        <p className="text-[clamp(1.1rem,4.5vw,1.5rem)] font-bold text-hibiscus">Kite Festival champion</p>
        <p className="mt-1 text-[clamp(1.4rem,6vw,2.2rem)] font-bold tracking-wide">s a t p i n</p>
      </motion.section>

      <BigButton label="Back to the map" icon={<KiteShape star className="h-[78%]" />} onClick={() => navigate('/map')} pulse />
    </div>
  )
}
