import { useState } from 'react'
import { BlendRound } from './BlendRound'
import { BuildRound } from './BuildRound'
import type { StepProps } from './types'
import { lettersSoFar, planWords } from './wordPlans'

/**
 * Word play from letter t onwards: reading words that grow from 2 to 4
 * letters (Blend It), then spelling one (Build It).
 */
export function WordWorkshop({ lesson, say, cheer, onDone }: StepProps) {
  const [plan] = useState(() => planWords(lesson))
  const [index, setIndex] = useState(0)
  const round = plan[index]

  const next = async () => {
    if (index + 1 < plan.length) {
      setIndex(index + 1)
    } else {
      await cheer()
      onDone()
    }
  }

  if (!round) return null

  return (
    <div className="flex h-full flex-col items-center">
      <div className="flex gap-2 pb-1" aria-label={`Word ${index + 1} of ${plan.length}`}>
        {plan.map((_, i) => (
          <span key={i} className={`size-3 rounded-full ${i <= index ? 'bg-ink/70' : 'bg-white/80'}`} />
        ))}
      </div>
      <div className="min-h-0 w-full flex-1">
        {round.mode === 'blend' ? (
          <BlendRound key={index} word={round.word} say={say} first={index === 0} onDone={() => void next()} />
        ) : (
          <BuildRound key={index} word={round.word} known={lettersSoFar(lesson)} say={say} onDone={() => void next()} />
        )}
      </div>
    </div>
  )
}
