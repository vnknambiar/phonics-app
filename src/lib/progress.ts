import type { LetterLesson } from '../content/types'

/**
 * Level 1 progress, saved on this device only (accounts arrive in Phase 4).
 * Browser storage can be missing or full, so every read and write is guarded:
 * the app keeps working, it just forgets.
 */

const KEY = 'smile-and-spell.progress.v1'

export interface Progress {
  lettersDone: string[]
  quizDone: boolean
  /** Letters the child didn't get right first time in the quiz, for the parents' area. */
  quizMisses: string[]
}

// A new object every time, so one screen's changes never leak into another's.
const empty = (): Progress => ({ lettersDone: [], quizDone: false, quizMisses: [] })

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []

export function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return empty()
    const data = JSON.parse(raw) as Partial<Progress>
    return {
      lettersDone: strings(data.lettersDone),
      quizDone: data.quizDone === true,
      quizMisses: strings(data.quizMisses),
    }
  } catch {
    return empty()
  }
}

function saveProgress(progress: Progress): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress))
  } catch {
    // Storage unavailable: nothing to do.
  }
}

export function markLetterDone(letter: string): Progress {
  const progress = loadProgress()
  if (!progress.lettersDone.includes(letter)) progress.lettersDone.push(letter)
  saveProgress(progress)
  return progress
}

/** For grown-ups trying the app: open every letter and the quiz. */
export function markLettersDone(letters: string[]): Progress {
  const progress = loadProgress()
  progress.lettersDone = [...new Set([...progress.lettersDone, ...letters])]
  saveProgress(progress)
  return progress
}

export function markQuizDone(misses: string[]): Progress {
  const progress = loadProgress()
  progress.quizDone = true
  progress.quizMisses = [...new Set(misses)]
  saveProgress(progress)
  return progress
}

export function resetProgress(): void {
  saveProgress(empty())
}

/**
 * How each kite on the map looks:
 * done (finished), next (the one to play now), locked (finish earlier ones first),
 * soon (its turn has come but it isn't built yet).
 */
export type KiteState = 'done' | 'next' | 'locked' | 'soon'

export function kiteStates(lessons: LetterLesson[], progress: Progress): { letters: Record<string, KiteState>; quiz: KiteState } {
  const letters: Record<string, KiteState> = {}
  let foundNext = false
  for (const lesson of lessons) {
    if (progress.lettersDone.includes(lesson.letter)) {
      letters[lesson.letter] = 'done'
    } else if (!foundNext) {
      foundNext = true
      letters[lesson.letter] = lesson.ready ? 'next' : 'soon'
    } else {
      letters[lesson.letter] = 'locked'
    }
  }
  const allDone = lessons.every((l) => progress.lettersDone.includes(l.letter))
  const quiz: KiteState = progress.quizDone ? 'done' : allDone ? 'next' : 'locked'
  return { letters, quiz }
}
