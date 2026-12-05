import { describe, expect, it } from 'vitest'
import { LEVEL_1, findLesson } from '../../content/level1'
import { hasPicture } from '../../content/words'
import { buildQuiz, answerOf } from '../quiz/quizQuestions'
import { lettersBefore, pictureChoices, planWords, warmUpRounds } from './wordPlans'

const lesson = (letter: string) => findLesson(letter)!

describe('warm-up', () => {
  it('only asks about letters already learned, always with three choices', () => {
    expect(warmUpRounds(lesson('s'))).toEqual([])
    for (const l of LEVEL_1.slice(1)) {
      const rounds = warmUpRounds(l)
      expect(rounds.length).toBe(Math.min(3, lettersBefore(l).length))
      for (const round of rounds) {
        expect(lettersBefore(l)).toContain(round.answer)
        expect(round.choices).toHaveLength(3)
        expect(new Set(round.choices).size).toBe(3)
        expect(round.choices).not.toContain(l.letter)
      }
    }
  })
})

describe('word games', () => {
  it('reads words from short to long, then builds one', () => {
    for (const letter of ['t', 'p', 'i', 'n']) {
      const plan = planWords(lesson(letter))
      const reads = plan.filter((r) => r.mode === 'blend').map((r) => r.word.length)
      expect(reads).toEqual([...reads].sort((a, b) => a - b))
      expect(plan.at(-1)?.mode).toBe('build')
    }
    expect(planWords(lesson('s'))).toEqual([])
  })

  it('only uses letters the child has met', () => {
    for (const letter of ['t', 'p', 'i', 'n']) {
      const known = [...lettersBefore(lesson(letter)), letter]
      for (const round of planWords(lesson(letter))) {
        expect([...round.word].every((ch) => known.includes(ch)), round.word).toBe(true)
      }
    }
  })

  it('offers three different pictures, including the right one', () => {
    const choices = pictureChoices('ants')
    expect(choices).toHaveLength(3)
    expect(choices).toContain('ants')
    expect(choices).not.toContain('ant')
    expect(choices.every(hasPicture)).toBe(true)
  })
})

describe('Kite Festival quiz', () => {
  it('has 10 questions, each with three different choices including the answer', () => {
    const quiz = buildQuiz()
    expect(quiz).toHaveLength(10)
    expect(quiz.filter((q) => q.kind === 'which-kite')).toHaveLength(4)
    for (const q of quiz) {
      expect(q.choices).toHaveLength(3)
      expect(new Set(q.choices).size).toBe(3)
      expect(q.choices).toContain(answerOf(q))
      if (q.kind !== 'which-kite') expect(q.choices.every(hasPicture)).toBe(true)
    }
  })

  it('only asks "starts with" about pictures that really start with that letter', () => {
    for (const q of buildQuiz()) {
      if (q.kind !== 'starts-with') continue
      expect(q.answer.startsWith(q.letter)).toBe(true)
      expect(q.choices.filter((c) => c.startsWith(q.letter))).toEqual([q.answer])
    }
  })
})
