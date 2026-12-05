import type { VoiceLine } from './types'

/**
 * Every general spoken line in the app, in one place.
 * Codes match Priyanka's recording script, and each code is also the file name
 * (A1 is audio/voice/a1.mp3). Letter-specific lines live in level1.ts.
 *
 * To change a line: edit the text here, then ask Claude to refresh the
 * recording script and the stand-in audio.
 */
const P = 'priyanka' as const
const M = 'mithu' as const

export const VOICE = {
  // A: Welcome
  welcomeHello: { code: 'A1', section: 'Welcome', speaker: P, text: "Hello! I'm Priyanka.", direction: 'Big, warm welcome' },
  welcomeMithu: { code: 'A2', section: 'Welcome', speaker: P, text: 'And this is my friend, Mithu the parrot!', direction: 'Proud, as if pointing to him' },
  welcomeTogether: { code: 'A3', section: 'Welcome', speaker: P, text: "Let's smile and spell together!", direction: 'Excited, inviting' },
  welcomeTapPlay: { code: 'A4', section: 'Welcome', speaker: P, text: 'Tap the big yellow button to play.', direction: "Clear and slow; it's an instruction" },
  letsGo: { code: 'A5', section: 'Welcome', speaker: P, text: "Let's go!", direction: 'Bright, a little burst of energy' },
  mapStart: { code: 'A6', section: 'Welcome', speaker: P, text: 'Tap the first kite to start.', direction: 'Clear and encouraging' },
  tapHouse: { code: 'A7', section: 'Welcome', speaker: P, text: 'Tap the house to go back home.', direction: 'Clear and slow' },

  // B: Mithu's cheers
  mithuHello: { code: 'B1', section: "Mithu's cheers", speaker: M, text: 'Hello, friend!', direction: 'Chirpy, delighted to be tapped' },
  mithuHelloHello: { code: 'B2', section: "Mithu's cheers", speaker: M, text: 'Hello, hello!', direction: 'Parrot-style repeat, playful' },
  mithuYay: { code: 'B3', section: "Mithu's cheers", speaker: M, text: 'Yay!', direction: 'Short and joyful' },
  mithuHooray: { code: 'B4', section: "Mithu's cheers", speaker: M, text: 'Hooray!', direction: 'Big cheer' },
  mithuWellDone: { code: 'B5', section: "Mithu's cheers", speaker: M, text: 'Well done!', direction: 'Proud and happy' },
  mithuYouDidIt: { code: 'B6', section: "Mithu's cheers", speaker: M, text: 'You did it!', direction: 'Amazed, celebrating' },
  mithuWow: { code: 'B7', section: "Mithu's cheers", speaker: M, text: 'Wow!', direction: 'Wide-eyed surprise' },
  mithuLetsPlay: { code: 'B8', section: "Mithu's cheers", speaker: M, text: "Let's play!", direction: "Bouncy, can't wait" },

  // C: Everyday teaching lines
  listen: { code: 'C1', section: 'Teaching lines', speaker: P, text: "Let's listen.", direction: 'Soft, drawing the child in' },
  yourTurn: { code: 'C2', section: 'Teaching lines', speaker: P, text: 'Your turn!', direction: 'Encouraging, handing over' },
  tapSpeaker: { code: 'C3', section: 'Teaching lines', speaker: P, text: 'Tap the speaker to hear it again.', direction: 'Clear and slow' },
  whichOne: { code: 'C4', section: 'Teaching lines', speaker: P, text: 'Which one shall we play?', direction: 'Curious, inviting a choice' },
  letterSays: { code: 'C5', section: 'Teaching lines', speaker: P, text: 'This letter says…', direction: 'Build up and stop; the app plays the sound next' },
  canYouFind: { code: 'C6', section: 'Teaching lines', speaker: P, text: 'Can you find…', direction: 'Stop with a rising, curious tone' },
  greatListening: { code: 'C7', section: 'Teaching lines', speaker: P, text: 'Great listening!', direction: 'Warm praise' },
  goodTry: { code: 'C8', section: 'Teaching lines', speaker: P, text: "Good try! Let's try again.", direction: 'Kind and cheerful, never disappointed' },
  blendTogether: { code: 'C9', section: 'Teaching lines', speaker: P, text: "Let's blend the sounds together.", direction: 'Clear, a little slower' },
  restTime: { code: 'C10', section: 'Teaching lines', speaker: P, text: 'Time for a little rest. See you soon!', direction: 'Gentle goodbye' },

  // F: Map and grown-ups
  mapPick: { code: 'F1', section: 'Map and grown-ups', speaker: P, text: 'Pick a kite to play.', direction: 'Inviting' },
  kiteLocked: { code: 'F2', section: 'Map and grown-ups', speaker: P, text: "That kite is still tied up. Let's finish the one before it first!", direction: 'Gentle, encouraging' },
  kiteSoon: { code: 'F3', section: 'Map and grown-ups', speaker: P, text: 'That kite is coming soon!', direction: 'Cheerful promise' },
  grownUps: { code: 'F4', section: 'Map and grown-ups', speaker: P, text: 'This part is for grown-ups.', direction: 'Friendly but clear' },

  // G: Lesson steps (used for every letter)
  meetNewSound: { code: 'G1', section: 'Lesson steps', speaker: P, text: 'Meet a new sound!', direction: 'Excited reveal' },
  sayWithMe: { code: 'G2', section: 'Lesson steps', speaker: P, text: 'Say it with me!', direction: 'Inviting, then pause' },
  doAction: { code: 'G3', section: 'Lesson steps', speaker: P, text: "Now let's do the action.", direction: 'Playful' },
  storyTime: { code: 'G4', section: 'Lesson steps', speaker: P, text: 'Story time! Tap the letter when it shines.', direction: 'Storyteller voice' },
  traceStart: { code: 'G5', section: 'Lesson steps', speaker: P, text: 'Trace the letter with your finger. Start at the green dot.', direction: 'Clear and slow' },
  traceAgain: { code: 'G6', section: 'Lesson steps', speaker: P, text: 'Lovely! Now trace it again.', direction: 'Warm' },
  traceDots: { code: 'G7', section: 'Lesson steps', speaker: P, text: 'One more time. Just follow the dots.', direction: 'Encouraging' },
  huntIntro: { code: 'G8', section: 'Lesson steps', speaker: P, text: 'Tap the pictures that start with…', direction: 'Stop; the app plays the sound next' },
  popIntro: { code: 'G9', section: 'Lesson steps', speaker: P, text: 'Pop the kites that say…', direction: 'Stop; the app plays the sound next' },
  mithuTalkIntro: { code: 'G10', section: 'Lesson steps', speaker: P, text: 'Mithu is talking in sounds. Which picture is he saying?', direction: 'Curious, playful' },
  newSoundLearned: { code: 'G11', section: 'Lesson steps', speaker: P, text: 'You learned a new sound!', direction: 'Proud celebration' },
  kiteFlying: { code: 'G12', section: 'Lesson steps', speaker: P, text: 'Your kite is flying in the sky!', direction: 'Joyful' },
  tapArrow: { code: 'G13', section: 'Lesson steps', speaker: P, text: 'Tap the arrow to go on.', direction: 'Clear and simple' },
  tapLetterAgain: { code: 'G14', section: 'Lesson steps', speaker: P, text: 'Tap the letter to hear it again.', direction: 'Clear and simple' },
  warmUp: { code: 'G15', section: 'Lesson steps', speaker: P, text: "Let's warm up! Tap the kite that says…", direction: 'Stop; the app plays the sound next' },
  blendIntro: { code: 'G16', section: 'Lesson steps', speaker: P, text: "Let's read a word! Tap each kite to hear its sound.", direction: 'Inviting, clear' },
  blendSlide: { code: 'G17', section: 'Lesson steps', speaker: P, text: 'Now slide your finger along the arrow, and blend the sounds.', direction: 'Clear and slow' },
  whichPicture: { code: 'G18', section: 'Lesson steps', speaker: P, text: 'Which picture is it?', direction: 'Curious' },
  buildIntro: { code: 'G19', section: 'Lesson steps', speaker: P, text: "Let's build a word! Tap the kites to spell…", direction: 'Stop; the app says the word next' },
  youReadIt: { code: 'G20', section: 'Lesson steps', speaker: P, text: 'You read it!', direction: 'Proud and delighted' },
  youBuiltIt: { code: 'G21', section: 'Lesson steps', speaker: P, text: 'You built it!', direction: 'Proud and delighted' },

  // Q: Kite Festival quiz
  quizStart: { code: 'Q1', section: 'Kite Festival quiz', speaker: P, text: "It's Kite Festival time! Let's play a game with all our sounds.", direction: 'Festive, excited' },
  quizWhichKite: { code: 'Q2', section: 'Kite Festival quiz', speaker: P, text: 'Which kite says…', direction: 'Stop; the app plays the sound next' },
  quizStartsWith: { code: 'Q3', section: 'Kite Festival quiz', speaker: P, text: 'Which picture starts with this letter?', direction: 'Curious' },
  quizReadFind: { code: 'Q4', section: 'Kite Festival quiz', speaker: P, text: 'Read the word, and find its picture.', direction: 'Clear and slow' },
  quizDone: { code: 'Q5', section: 'Kite Festival quiz', speaker: P, text: 'Level one is done! You are a superstar!', direction: 'Biggest celebration' },
} as const satisfies Record<string, VoiceLine>

export type VoiceId = keyof typeof VOICE

/** Where a line's recording lives inside the site. */
export function lineFile(line: VoiceLine): string {
  return `audio/voice/${line.code.toLowerCase()}.mp3`
}
