/**
 * Writes docs/audio-script.csv: every clip Priyanka needs to record,
 * built from the app's own content so the two never drift apart.
 *
 * Run with:  node --experimental-strip-types scripts/export-audio-script.ts
 */
import { writeFileSync } from 'node:fs'
import { LEVEL_1 } from '../src/content/level1.ts'
import { LETTER_SOUNDS, soundFile } from '../src/content/sounds.ts'
import type { VoiceLine } from '../src/content/types.ts'
import { VOICE, lineFile } from '../src/content/voice.ts'
import { SEGMENTED_WORDS, WORDS, segmentedFile, segmentedText, wordFile } from '../src/content/words.ts'

type Row = [code: string, section: string, speaker: string, text: string, direction: string, file: string]

const speakerName = (line: VoiceLine) => (line.speaker === 'mithu' ? 'Mithu (Priyanka)' : 'Priyanka')
const lineRow = (line: VoiceLine): Row => [line.code, line.section, speakerName(line), line.text, line.direction, `public/${lineFile(line)}`]

const general = Object.values(VOICE) as VoiceLine[]
const beforeLessons = general.filter((l) => !l.code.startsWith('Q'))
const quiz = general.filter((l) => l.code.startsWith('Q'))
const lessons = LEVEL_1.flatMap((lesson) => [lesson.action, ...lesson.story.lines])

const rows: Row[] = [
  ...beforeLessons.map(lineRow),
  ...lessons.map(lineRow),
  ...quiz.map(lineRow),
  ...LETTER_SOUNDS.map((s): Row => [
    s.code,
    'Letter sounds',
    'Priyanka',
    `/${s.letter}/ (${s.length})`,
    `${s.direction}; say it 3 times`,
    `public/${soundFile(s.letter, s.length)}`,
  ]),
  ...WORDS.map((w): Row => [w.code, w.section, 'Priyanka', w.word, 'Whole word, clear, a little slow', `public/${wordFile(w.word)}`]),
  ...SEGMENTED_WORDS.map((w): Row => [
    w.code,
    'Mithu Talk',
    'Mithu (Priyanka)',
    segmentedText(w.word),
    `Mithu voice: each sound on its own with a short pause, no "uh" (the word "${w.word}")`,
    `public/${segmentedFile(w.word)}`,
  ]),
]

const escape = (value: string) => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value)
const csv = [['id', 'section', 'speaker', 'text', 'direction', 'file'], ...rows]
  .map((row) => row.map(escape).join(','))
  .join('\n')

writeFileSync('docs/audio-script.csv', `${csv}\n`)
console.log(`Wrote ${rows.length} clips to docs/audio-script.csv`)
