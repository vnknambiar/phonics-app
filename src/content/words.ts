/**
 * Every word the app says, and every picture it shows.
 * A word's recording is content/free/audio/words/<word>.mp3 and its picture
 * is content/free/images/<word>.svg.
 */

export interface WordEntry {
  code: string
  word: string
  section: string
}

/** Words children read and build in Level 1, using only s, a, t, p, i and n. */
const READING_WORDS = [
  'at', 'an', 'in', 'it', 'ant', 'sat', 'pat', 'tap', 'nap', 'pan', 'tan', 'pin', 'tin',
  'sit', 'pit', 'sip', 'tip', 'nip', 'tips', 'taps', 'snap', 'spin', 'ants', 'snip',
]

/** Picture names for Sound Hunt, Mithu Talk and the quiz (reading words above are not repeated). */
const PICTURE_WORDS = [
  'sun', 'sock', 'snake', 'six', 'sandwich',
  'apple', 'anchor', 'ambulance', 'arrow',
  'tiger', 'tomato', 'teddy', 'tent', 'table',
  'pen', 'pot', 'parrot', 'panda', 'pumpkin', 'pineapple',
  'insect', 'ink', 'igloo', 'itchy',
  'nest', 'net', 'nose', 'nut', 'nine',
  'ball', 'fish', 'kite', 'banana', 'dog', 'mango', 'lion', 'fan', 'cake', 'cat', 'bus',
]

/** Reading words that also have a picture, for "find the picture" games. */
export const PICTURED_READING_WORDS = ['ant', 'tap', 'pan', 'pin', 'tin', 'nap', 'sip', 'pit', 'sit', 'ants', 'spin', 'snip']

export function hasPicture(word: string): boolean {
  return PICTURE_WORDS.includes(word) || PICTURED_READING_WORDS.includes(word)
}

export const WORDS: WordEntry[] = [
  ...READING_WORDS.map((word, i) => ({ code: `E${i + 1}`, word, section: 'Level 1 words' })),
  ...PICTURE_WORDS.map((word, i) => ({ code: `P${i + 1}`, word, section: 'Picture words' })),
]

/** Words Mithu says one sound at a time ("s… u… n") in Mithu Talk. */
export interface SegmentedWord {
  code: string
  word: string
  sounds: string[]
}

export const SEGMENTED_WORDS: SegmentedWord[] = [
  { code: 'M1', word: 'sun', sounds: ['s', 'u', 'n'] },
  { code: 'M2', word: 'cat', sounds: ['c', 'a', 't'] },
  { code: 'M3', word: 'bus', sounds: ['b', 'u', 's'] },
  { code: 'M4', word: 'pen', sounds: ['p', 'e', 'n'] },
  { code: 'M5', word: 'ant', sounds: ['a', 'n', 't'] },
  { code: 'M6', word: 'pan', sounds: ['p', 'a', 'n'] },
  { code: 'M7', word: 'tap', sounds: ['t', 'a', 'p'] },
  { code: 'M8', word: 'sock', sounds: ['s', 'o', 'ck'] },
]

export function wordFile(word: string): string {
  return `content/free/audio/words/${word}.mp3`
}

export function segmentedFile(word: string): string {
  return `content/free/audio/words/${word}-sounds.mp3`
}

export function segmentedText(word: string): string {
  const entry = SEGMENTED_WORDS.find((w) => w.word === word)
  return entry ? entry.sounds.join('… ') : word
}

export function pictureFile(word: string): string {
  return `content/free/images/${word}.svg`
}
