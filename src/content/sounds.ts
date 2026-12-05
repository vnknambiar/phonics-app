import type { SoundLength } from './types'

/**
 * Level 1 letter sounds. Stretchy sounds (s, a, i, n) have a short and a long
 * recording; bouncy sounds (t, p) can only be short.
 * These must always be real recordings: never text-to-speech.
 */
export interface LetterSound {
  code: string
  letter: string
  length: SoundLength
  direction: string
}

export const LETTER_SOUNDS: LetterSound[] = [
  { code: 'D1', letter: 's', length: 'short', direction: "The hiss at the start of 'sun'; not 'suh' or 'ess'" },
  { code: 'D2', letter: 's', length: 'long', direction: "A snake's hiss 'sssss', about 2 seconds" },
  { code: 'D3', letter: 'a', length: 'short', direction: "The 'a' in 'ant'; not 'ay' or 'aah'" },
  { code: 'D4', letter: 'a', length: 'long', direction: "The same 'a', held about 2 seconds" },
  { code: 'D5', letter: 't', length: 'short', direction: "The 't' in 'tap', whispered; not 'tuh' or 'tee'" },
  { code: 'D6', letter: 'p', length: 'short', direction: "The 'p' in 'pan', a puff of air; not 'puh' or 'pee'" },
  { code: 'D7', letter: 'i', length: 'short', direction: "The 'i' in 'insect'; not 'eye' or 'ee'" },
  { code: 'D8', letter: 'i', length: 'long', direction: "The same 'i', held about 2 seconds" },
  { code: 'D9', letter: 'n', length: 'short', direction: "The 'n' in 'net', a short hum; not 'nuh' or 'en'" },
  { code: 'D10', letter: 'n', length: 'long', direction: "'nnnn' hummed about 2 seconds" },
]

/** File for a letter's sound. Asking for a long t or p gives the short one. */
export function soundFile(letter: string, length: SoundLength = 'short'): string {
  const hasLong = LETTER_SOUNDS.some((s) => s.letter === letter && s.length === 'long')
  const chosen = length === 'long' && hasLong ? 'long' : 'short'
  return `content/free/audio/sounds/${letter}-${chosen}.mp3`
}
