import { describe, expect, it } from 'vitest'
import { LEVEL_1 } from '../content/level1'
import { kiteStates, loadProgress, markLetterDone, markQuizDone, resetProgress } from './progress'

describe('progress', () => {
  it('starts empty and remembers finished letters', () => {
    expect(loadProgress()).toEqual({ lettersDone: [], quizDone: false, quizMisses: [] })
    markLetterDone('s')
    markLetterDone('s')
    expect(loadProgress().lettersDone).toEqual(['s'])
    resetProgress()
    expect(loadProgress().lettersDone).toEqual([])
  })

  it('survives broken saved data', () => {
    window.localStorage.setItem('smile-and-spell.progress.v1', '{not json')
    expect(loadProgress()).toEqual({ lettersDone: [], quizDone: false, quizMisses: [] })
  })

  it('unlocks one letter at a time, in order', () => {
    const fresh = kiteStates(LEVEL_1, { lettersDone: [], quizDone: false, quizMisses: [] })
    expect(fresh.letters).toMatchObject({ s: 'next', a: 'locked', n: 'locked' })
    expect(fresh.quiz).toBe('locked')

    const afterS = kiteStates(LEVEL_1, { lettersDone: ['s'], quizDone: false, quizMisses: [] })
    expect(afterS.letters.s).toBe('done')
    expect(afterS.letters.a).toBe(LEVEL_1[1].ready ? 'next' : 'soon')
    expect(afterS.letters.t).toBe('locked')
  })

  it('opens the quiz only when all six letters are done', () => {
    const five = kiteStates(LEVEL_1, { lettersDone: ['s', 'a', 't', 'p', 'i'], quizDone: false, quizMisses: [] })
    expect(five.quiz).toBe('locked')
    const all = kiteStates(LEVEL_1, { lettersDone: ['s', 'a', 't', 'p', 'i', 'n'], quizDone: false, quizMisses: [] })
    expect(all.quiz).toBe('next')
  })

  it('remembers the quiz and the letters to practise', () => {
    markQuizDone(['t', 't', 'n'])
    expect(loadProgress()).toMatchObject({ quizDone: true, quizMisses: ['t', 'n'] })
  })
})
