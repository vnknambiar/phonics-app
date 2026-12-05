import { LEVEL_1 } from '../../content/level1'
import type { LetterLesson } from '../../content/types'
import { PICTURED_READING_WORDS } from '../../content/words'
import { shuffle } from './types'

// Pure planning for the warm-up and word games, kept apart so it can be tested.

/** Simple letters outside Level 1, used to make up three choices early on. */
const OUTSIDE_LETTERS = ['o', 'm', 'h', 'e', 'b']

/** Letters taught before this one, in teaching order. */
export function lettersBefore(lesson: LetterLesson): string[] {
  const index = LEVEL_1.findIndex((l) => l.letter === lesson.letter)
  return LEVEL_1.slice(0, Math.max(0, index)).map((l) => l.letter)
}

/** Letters the child knows by the end of this lesson. */
export function lettersSoFar(lesson: LetterLesson): string[] {
  return [...lettersBefore(lesson), lesson.letter]
}

export interface WarmUpRound {
  answer: string
  choices: string[]
}

/** Up to three quick "which kite says…?" rounds on letters already learned. */
export function warmUpRounds(lesson: LetterLesson): WarmUpRound[] {
  const earlier = lettersBefore(lesson)
  return shuffle(earlier)
    .slice(0, 3)
    .map((answer) => {
      const others = shuffle(earlier.filter((l) => l !== answer)).slice(0, 2)
      for (const extra of shuffle(OUTSIDE_LETTERS)) {
        if (others.length >= 2) break
        others.push(extra)
      }
      return { answer, choices: shuffle([answer, ...others]) }
    })
}

export interface WordRound {
  mode: 'blend' | 'build'
  word: string
}

/**
 * The word games for one lesson: reading words from short to long
 * (2 letters, then 3, then a 4-letter "stretch" word), then one word to build.
 * Words are picked at random from the lesson's lists, so replays differ.
 */
export function planWords(lesson: LetterLesson): WordRound[] {
  if (lesson.wordPlay.kind !== 'blend') return []
  const { read, build, stretch } = lesson.wordPlay
  const reading = shuffle(read)
    .slice(0, 3)
    .sort((a, b) => a.length - b.length)
  return [
    ...reading.map((word) => ({ mode: 'blend' as const, word })),
    ...shuffle(stretch)
      .slice(0, 1)
      .map((word) => ({ mode: 'blend' as const, word })),
    ...shuffle(build)
      .slice(0, 1)
      .map((word) => ({ mode: 'build' as const, word })),
  ]
}

/** Three pictures to choose from: the word's own and two different ones. */
export function pictureChoices(word: string): string[] {
  const singular = word.endsWith('s') ? word.slice(0, -1) : word
  const others = PICTURED_READING_WORDS.filter((w) => w !== word && w !== singular && w !== `${word}s`)
  return shuffle([word, ...shuffle(others).slice(0, 2)])
}
