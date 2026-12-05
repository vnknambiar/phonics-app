import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { lessonFiles, lessonPictures } from '../lib/clips'
import { LEVEL_1 } from './level1'
import { LETTER_SOUNDS, soundFile } from './sounds'
import { VOICE, lineFile } from './voice'
import { SEGMENTED_WORDS, WORDS, segmentedFile, wordFile } from './words'

// Checks that every sound and picture the app asks for really exists,
// so a missing file is caught here rather than by a child.
const exists = (file: string) => existsSync(`public/${file}`)

describe('Level 1 content', () => {
  it('has a recording (or stand-in) for every line, sound and word', () => {
    const files = [
      ...Object.values(VOICE).map(lineFile),
      ...LEVEL_1.flatMap((l) => [l.action, ...l.story.lines]).map(lineFile),
      ...LETTER_SOUNDS.map((s) => soundFile(s.letter, s.length)),
      ...WORDS.map((w) => wordFile(w.word)),
      ...SEGMENTED_WORDS.map((w) => segmentedFile(w.word)),
    ]
    expect(files.filter((f) => !exists(f))).toEqual([])
  })

  it('gives every clip its own code', () => {
    const codes = [
      ...Object.values(VOICE).map((l) => l.code),
      ...LEVEL_1.flatMap((l) => [l.action, ...l.story.lines]).map((l) => l.code),
      ...LETTER_SOUNDS.map((s) => s.code),
      ...WORDS.map((w) => w.code),
      ...SEGMENTED_WORDS.map((w) => w.code),
    ]
    expect(new Set(codes).size).toBe(codes.length)
  })

  it('has everything a ready lesson needs', () => {
    for (const lesson of LEVEL_1.filter((l) => l.ready)) {
      expect(lesson.strokes.length, `${lesson.letter} strokes`).toBeGreaterThan(0)
      expect(lessonFiles(lesson).filter((f) => !exists(f)), `${lesson.letter} audio`).toEqual([])
      expect(lessonPictures(lesson).filter((f) => !exists(f)), `${lesson.letter} pictures`).toEqual([])
    }
  })

  it('keeps the six letters in teaching order', () => {
    expect(LEVEL_1.map((l) => l.letter).join('')).toBe('satpin')
  })
})
