import { soundFile } from '../content/sounds'
import type { Clip, LetterLesson, SoundLength, VoiceLine } from '../content/types'
import { VOICE, lineFile, type VoiceId } from '../content/voice'
import { PICTURED_READING_WORDS, hasPicture, pictureFile, segmentedFile, segmentedText, wordFile } from '../content/words'

// Small helpers that turn content into things the voice can play.

export function fromLine(line: VoiceLine): Clip {
  return { file: lineFile(line), speaker: line.speaker, kind: 'line', text: line.text }
}

/** Mithu's short cheers, picked at random after a success. */
export const CHEER_LINES: VoiceId[] = ['mithuYay', 'mithuWellDone', 'mithuYouDidIt', 'mithuWow', 'mithuHooray']

/** A general line by name, for example line('welcomeHello'). */
export function line(id: VoiceId): Clip {
  return fromLine(VOICE[id])
}

/** A letter sound. These have no text, so they never fall back to text-to-speech. */
export function letterSound(letter: string, length: SoundLength = 'short'): Clip {
  return { file: soundFile(letter, length), speaker: 'priyanka', kind: 'sound' }
}

export function word(text: string): Clip {
  return { file: wordFile(text), speaker: 'priyanka', kind: 'word', text }
}

/** Mithu saying a word one sound at a time: "s… u… n". */
export function wordInSounds(text: string): Clip {
  return { file: segmentedFile(text), speaker: 'mithu', kind: 'word', text: segmentedText(text) }
}

/** The sound as children should copy it: held for stretchy sounds, three quick ones for bouncy sounds. */
export function modelSound(lesson: LetterLesson): Clip[] {
  if (lesson.stretchy) return [letterSound(lesson.letter, 'long')]
  const quick = letterSound(lesson.letter, 'short')
  return [quick, quick, quick]
}

/** Every audio file a letter lesson uses, so it can be loaded before it's needed. */
export function lessonFiles(lesson: LetterLesson): string[] {
  const { letter, hunt, wordPlay } = lesson
  const words = [...hunt.targets, ...hunt.others]
  const files = [
    soundFile(letter, 'short'),
    soundFile(letter, 'long'),
    fromLine(lesson.action).file,
    ...lesson.story.lines.map((l) => fromLine(l).file),
    ...words.map(wordFile),
  ]
  if (wordPlay.kind === 'mithu-talk') {
    for (const round of wordPlay.rounds) files.push(segmentedFile(round[0]), ...round.map(wordFile))
  } else {
    files.push(...[...wordPlay.read, ...wordPlay.build, ...wordPlay.stretch].map(wordFile))
    files.push(...PICTURED_READING_WORDS.map(wordFile))
  }
  return files
}

/** Every picture a letter lesson shows. */
export function lessonPictures(lesson: LetterLesson): string[] {
  const words = [...lesson.hunt.targets, ...lesson.hunt.others]
  if (lesson.wordPlay.kind === 'mithu-talk') words.push(...lesson.wordPlay.rounds.flat())
  else words.push(...PICTURED_READING_WORDS)
  return [lesson.story.image, ...new Set(words.filter(hasPicture).map(pictureFile))]
}
