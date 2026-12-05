import type { Clip, LetterLesson } from '../../content/types'

export type Say = (clips: Clip | Clip[]) => Promise<boolean>

/** What every lesson step receives from the lesson player. */
export interface StepProps {
  lesson: LetterLesson
  say: Say
  /** Mithu hops and cheers. Resolves when he has finished. */
  cheer: () => Promise<boolean>
  /** The step is complete: the lesson shows the Next arrow. */
  onDone: () => void
}

/** Shuffles a copy of a list. */
export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const pause = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
