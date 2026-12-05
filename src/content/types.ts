// Shapes of the app's learning content. Free content lives in the app;
// premium levels will arrive from the server in these same shapes (Phase 5).

export type Speaker = 'priyanka' | 'mithu'

/** One spoken line in the recording script. `code` matches Priyanka's script (A1, B2, Ls1...). */
export interface VoiceLine {
  code: string
  section: string
  speaker: Speaker
  text: string
  /** How to say it: shown to Priyanka in the recording script. */
  direction: string
}

/** Something the app can play: a recorded line, a letter sound or a word. */
export interface Clip {
  /** Path inside the site, for example "audio/voice/a1.mp3". */
  file: string
  speaker: Speaker
  kind: 'line' | 'sound' | 'word'
  /** Words to show on screen and to fall back on if the file can't play. Letter sounds have none. */
  text?: string
}

export type SoundLength = 'short' | 'long'

/** One letter's lesson in Level 1. */
export interface LetterLesson {
  letter: string
  /** A word that starts with the sound, used in "s, as in sun". */
  example: string
  /** False until the lesson is built; the map shows "coming soon". */
  ready: boolean
  /** Can the sound be held ("sss")? Bouncy sounds like t and p can't. */
  stretchy: boolean
  /** "Slide your hand like a snake!" */
  action: VoiceLine
  story: { image: string; lines: VoiceLine[] }
  /** Finger-tracing strokes in a 100 x 130 box (x-height 29 to baseline 96), in writing order. */
  strokes: string[]
  hunt: { targets: string[]; others: string[] }
  /** Letters on the kites that are not this letter, in Kite Pop. */
  popOthers: string[]
  wordPlay: WordPlay
}

export type WordPlay =
  | { kind: 'mithu-talk'; rounds: string[][] }
  | { kind: 'blend'; read: string[]; build: string[]; stretch: string[] }
