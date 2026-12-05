import type { LetterLesson, VoiceLine } from './types'

/**
 * Level 1: s, a, t, p, i, n. Free for everyone.
 * Design approved by the owner on 20 Nov 2026 ("Level 1 design" doc).
 * Set ready: true when a letter's lesson is built and checked.
 */

const line = (code: string, letter: string, text: string, direction: string): VoiceLine => ({
  code,
  section: `Letter ${letter}`,
  speaker: 'priyanka',
  text,
  direction,
})

export const LEVEL_1: LetterLesson[] = [
  {
    letter: 's',
    example: 'sun',
    ready: true,
    stretchy: true,
    action: line('Ls1', 's', 'Slide your hand like a snake!', 'Playful; the app plays the sound after'),
    story: {
      image: 'content/free/images/story-s.svg',
      lines: [
        line('Ls2', 's', 'Sona the snake sat in the sun.', 'Storyteller voice'),
        line('Ls3', 's', '"Sss, sss," said Sona, so sleepy.', 'Make the "sss" a real hiss; sleepy at the end'),
        line('Ls4', 's', 'Then Sona saw six sweets!', 'Surprised and delighted'),
      ],
    },
    // Lowercase s: start at the top right, curve over and back, then round the bottom.
    strokes: ['M 68 41 C 64 32, 56 29, 49 29 C 38 29, 31 36, 31 44 C 31 53, 40 57, 50 61 C 60 65, 69 69, 69 79 C 69 89, 60 96, 49 96 C 40 96, 33 92, 30 85'],
    hunt: { targets: ['sun', 'sock', 'snake', 'six', 'sandwich'], others: ['ball', 'fish', 'kite'] },
    popOthers: ['o', 'm', 'b', 'h'],
    wordPlay: { kind: 'mithu-talk', rounds: [['sun', 'cat'], ['bus', 'pen']] },
  },
  {
    letter: 'a',
    example: 'ant',
    ready: true,
    stretchy: true,
    action: line('La1', 'a', 'Hold a pretend apple, open wide and take a bite!', 'Playful; the app plays the sound after'),
    story: {
      image: 'content/free/images/story-a.svg',
      lines: [
        line('La2', 'a', 'An ant found an apple.', 'Storyteller voice'),
        line('La3', 'a', 'The apple was as big as a bus!', 'Amazed'),
        line('La4', 'a', 'Ants, ants, ants came to help.', 'Busy and cheerful'),
      ],
    },
    // a: round like a c, then down the side.
    strokes: ['M 68 44 C 64 34, 57 29, 49 29 C 37 29, 29 43, 29 62 C 29 81, 37 96, 49 96 C 61 96, 69 81, 69 62', 'M 69 29 L 69 96'],
    hunt: { targets: ['apple', 'ant', 'anchor', 'ambulance', 'arrow'], others: ['banana', 'dog', 'kite'] },
    popOthers: ['s', 'o', 'm', 'h'],
    wordPlay: { kind: 'mithu-talk', rounds: [['ant', 'pan', 'sock'], ['tap', 'sun', 'pen']] },
  },
  {
    letter: 't',
    example: 'tap',
    ready: true,
    stretchy: false,
    action: line('Lt1', 't', 'Tap one finger on your hand, like drops from a tap!', 'Playful; the app plays the sound after'),
    story: {
      image: 'content/free/images/story-t.svg',
      lines: [
        line('Lt2', 't', 'Drip, drip went the tap: t, t, t.', 'Say the last three as crisp, whispered t sounds'),
        line('Lt3', 't', 'Tara put ten tomatoes in a tub.', 'Storyteller voice'),
        line('Lt4', 't', 'Time to wash them, Tara!', 'Cheerful'),
      ],
    },
    // t: down and curl, then across.
    strokes: ['M 48 12 L 48 84 C 48 92, 53 96, 61 96 C 65 96, 68 95, 71 93', 'M 31 32 L 67 32'],
    hunt: { targets: ['tap', 'tiger', 'tomato', 'teddy', 'tent', 'table'], others: ['mango', 'lion', 'fish'] },
    popOthers: ['s', 'a', 'f', 'm'],
    wordPlay: { kind: 'blend', read: ['at', 'sat'], build: ['at'], stretch: [] },
  },
  {
    letter: 'p',
    example: 'pan',
    ready: true,
    stretchy: false,
    action: line('Lp1', 'p', 'Close your hand, then pop your fingers open, like popcorn!', 'Playful; the app plays the sound after'),
    story: {
      image: 'content/free/images/story-p.svg',
      lines: [
        line('Lp2', 'p', 'Papa put popcorn in a pan.', 'Storyteller voice'),
        line('Lp3', 'p', 'Pop, pop, pop went the popcorn!', 'Bouncy'),
        line('Lp4', 'p', 'Mithu ate a piece. Perfect!', 'Delighted'),
      ],
    },
    // p: down below the line, then up and round.
    strokes: ['M 32 29 L 32 124', 'M 32 44 C 37 33, 45 29, 52 29 C 64 29, 71 42, 71 62 C 71 82, 63 96, 51 96 C 43 96, 36 91, 32 84'],
    hunt: { targets: ['pen', 'pot', 'parrot', 'panda', 'pumpkin', 'pineapple'], others: ['sun', 'fan', 'kite'] },
    popOthers: ['s', 'a', 't', 'm'],
    wordPlay: { kind: 'blend', read: ['pat', 'tap', 'sat'], build: ['tap', 'pat'], stretch: [] },
  },
  {
    letter: 'i',
    example: 'insect',
    ready: true,
    stretchy: true,
    action: line('Li1', 'i', "Scratch your arm. It's so itchy!", 'Playful; the app plays the sound after'),
    story: {
      image: 'content/free/images/story-i.svg',
      lines: [
        line('Li2', 'i', 'Inky the insect had an itch.', 'Storyteller voice'),
        line('Li3', 'i', "Itch, itch, itch on Inky's leg!", 'Wriggly and funny'),
        line('Li4', 'i', 'Inky hid in the grass, still itchy.', 'Giggly'),
      ],
    },
    // i: down, then the dot.
    strokes: ['M 50 33 L 50 96', 'M 50 6 L 50 11'],
    hunt: { targets: ['insect', 'ink', 'igloo', 'itchy'], others: ['sun', 'dog', 'cake'] },
    popOthers: ['s', 'a', 't', 'p'],
    wordPlay: { kind: 'blend', read: ['it', 'sit', 'tip', 'sip', 'pit'], build: ['sit', 'tip'], stretch: ['tips', 'taps'] },
  },
  {
    letter: 'n',
    example: 'nest',
    ready: true,
    stretchy: true,
    action: line('Ln1', 'n', 'Touch your nose and hum. Can you feel it buzz?', 'Playful; the app plays the sound after'),
    story: {
      image: 'content/free/images/story-n.svg',
      lines: [
        line('Ln2', 'n', 'Nina had a net and a nest.', 'Storyteller voice'),
        line('Ln3', 'n', 'Nine nuts fell in the net.', 'Counting, a little dramatic'),
        line('Ln4', 'n', '"Nice!" said Nina, with a nod.', 'Pleased'),
      ],
    },
    // n: down, then up, over and down.
    strokes: ['M 32 29 L 32 96', 'M 32 44 C 37 34, 45 29, 52 29 C 63 29, 68 37, 68 48 L 68 96'],
    hunt: { targets: ['nest', 'net', 'nose', 'nut', 'nine'], others: ['ball', 'cat', 'kite'] },
    popOthers: ['s', 'a', 't', 'p', 'i'],
    wordPlay: { kind: 'blend', read: ['in', 'an', 'pin', 'tin', 'pan', 'nap'], build: ['pin', 'nap'], stretch: ['snap', 'spin', 'ants', 'snip'] },
  },
]

export function findLesson(letter: string | undefined): LetterLesson | undefined {
  return LEVEL_1.find((lesson) => lesson.letter === letter)
}
