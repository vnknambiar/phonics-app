import { LEVEL_1 } from '../../content/level1'
import { hasPicture } from '../../content/words'
import { shuffle } from '../activities/types'
import { pictureChoices } from '../activities/wordPlans'

export type QuizQuestion =
  | { kind: 'which-kite'; letter: string; choices: string[] }
  | { kind: 'starts-with'; letter: string; answer: string; choices: string[] }
  | { kind: 'read-find'; word: string; choices: string[] }

/** Words for "read and find": all spelled with s, a, t, p, i, n, all with clear pictures. */
const READ_FIND = ['pin', 'tap', 'pan', 'nap', 'tin', 'sip', 'sit', 'ants', 'spin', 'snip', 'pit']
/** Pictures that are hard to name without help, kept out of the quiz. */
const SKIP = ['itchy']

const quizPictures = (words: string[]) => words.filter((w) => hasPicture(w) && !SKIP.includes(w))

/**
 * The Kite Festival quiz: 10 questions covering all six letters.
 * 4 "which kite says…?", 3 "which picture starts with…?", 3 "read and find",
 * mixed together. Every question has 3 choices.
 */
export function buildQuiz(): QuizQuestion[] {
  const letters = LEVEL_1.map((l) => l.letter)

  const whichKite: QuizQuestion[] = shuffle(letters)
    .slice(0, 4)
    .map((letter) => ({
      kind: 'which-kite',
      letter,
      choices: shuffle([letter, ...shuffle(letters.filter((l) => l !== letter)).slice(0, 2)]),
    }))

  const startsWith: QuizQuestion[] = shuffle(LEVEL_1)
    .slice(0, 3)
    .map((lesson) => {
      const answer = shuffle(quizPictures(lesson.hunt.targets))[0]
      const others = shuffle(quizPictures(LEVEL_1.filter((l) => l !== lesson).flatMap((l) => l.hunt.targets))).slice(0, 2)
      return { kind: 'starts-with', letter: lesson.letter, answer, choices: shuffle([answer, ...others]) }
    })

  const readFind: QuizQuestion[] = shuffle(READ_FIND)
    .slice(0, 3)
    .map((word) => ({ kind: 'read-find', word, choices: pictureChoices(word) }))

  const mixed: QuizQuestion[] = []
  for (let i = 0; i < 4; i++) {
    mixed.push(whichKite[i])
    if (startsWith[i]) mixed.push(startsWith[i])
    if (readFind[i]) mixed.push(readFind[i])
  }
  return mixed
}

/** The right answer of a question, as it appears among the choices. */
export function answerOf(question: QuizQuestion): string {
  if (question.kind === 'which-kite') return question.letter
  if (question.kind === 'starts-with') return question.answer
  return question.word
}
