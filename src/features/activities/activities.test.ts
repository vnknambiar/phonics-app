import { describe, expect, it } from 'vitest'
import { newGateQuestion } from '../auth/gate'
import { splitStoryLine } from './storyText'
import { advance, between, isComplete, type Point } from './traceMath'

const line: Point[] = Array.from({ length: 21 }, (_, i) => ({ x: i * 2, y: 50 }))

describe('finger tracing', () => {
  it('moves forward when the finger follows the line', () => {
    let covered = 0
    for (let x = 0; x <= 40; x += 2) covered = advance(line, covered, { x, y: 53 })
    expect(isComplete(line, covered)).toBe(true)
  })

  it("doesn't count a finger far from the line", () => {
    expect(advance(line, 0, { x: 0, y: 80 })).toBe(0)
  })

  it("can't jump ahead to the end of the line", () => {
    expect(advance(line, 0, { x: 40, y: 50 })).toBe(0)
  })

  it('fills in fast swipes so they still count', () => {
    let covered = 0
    for (const p of between({ x: 0, y: 50 }, { x: 40, y: 50 })) covered = advance(line, covered, p)
    expect(isComplete(line, covered)).toBe(true)
  })
})

describe('story lines', () => {
  it('marks words that start with the letter, ignoring quotes', () => {
    const tokens = splitStoryLine('"Sss, sss," said Sona, so sleepy.', 's')
    expect(tokens.filter((t) => t.target).map((t) => t.first + t.rest)).toEqual([
      'Sss,', 'sss,"', 'said', 'Sona,', 'so', 'sleepy.',
    ])
    expect(splitStoryLine('Then Sona saw six sweets!', 's').filter((t) => t.target)).toHaveLength(4)
  })

  it('leaves out words where the letter makes another sound', () => {
    const targets = (text: string, letter: string) =>
      splitStoryLine(text, letter).filter((t) => t.target).map((t) => (t.first + t.rest).replace(/[^A-Za-z]/g, ''))
    expect(targets('Time to wash them, Tara!', 't')).toEqual(['Time', 'to', 'Tara'])
    expect(targets('Drip, drip went the tap: t, t, t.', 't')).toEqual(['tap', 't', 't', 't'])
    expect(targets('The apple was as big as a bus!', 'a')).toEqual(['apple', 'as', 'as'])
  })
})

describe('parental gate question', () => {
  it('always uses numbers from 3 to 9', () => {
    expect(newGateQuestion(() => 0)).toEqual({ a: 3, b: 3 })
    expect(newGateQuestion(() => 0.999)).toEqual({ a: 9, b: 9 })
  })
})
