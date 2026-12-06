# Decisions

A record of choices made while building Smile and Spell with Priyanka, newest first.
Each entry gives the date, the decision and the reason.

## 2026-12-06: All of Priyanka's recordings, and "Group 1"

| Decision | Reason |
| --- | --- |
| All 161 clips are now Priyanka's recordings from the updated script, replacing the 2026-12-05 first takes and every stand-in. | She recorded the full updated script (Sections A to Q). |
| Mithu's lines (B1-B8, M1-M8) are her recordings raised 5 semitones, voice and tone together, so he sounds squeaky and cartoon-like. | Owner asked for a higher, cartoon voice for Mithu. |
| "Level 1" is now "Group 1" everywhere children and parents see it. Seven groups make up Level 1; paid content is Groups 2 to 7. Page addresses (#/level-1/...) and code names are unchanged. | Owner's terminology. Addresses stay the same so saved links and progress keep working. |
| Q5 now reads "Group one is done!" but her recording still says "Level one". It needs re-recording. | The rename came after the recording. |

## 2026-12-05: Priyanka's first recordings

| Decision | Reason |
| --- | --- |
| 53 of Priyanka's clips replace the stand-ins: A1-A7, B1-B8, C1-C10, all letter sounds (D1-D10) and words E1-E18. Cut from her Sections A-E, trimmed, levelled to the same loudness, mp3 mono 96 kbps. | She recorded from the earlier script; these lines match the current one by order and length. Owner to confirm by ear. |
| For short letter sounds, the middle of her three takes is used. Long sounds were said once and used as they are. | One clean take per file; the app repeats bouncy sounds itself. |
| Every other line keeps its stand-in until she records it (108 lines, from the updated script). | The app works throughout while recording continues. |

## 2026-11-22: Letters a, t, p, i, n and the Kite Festival quiz

| Decision | Reason |
| --- | --- |
| Letters a, t, p, i and n follow the same routine as s, plus a warm-up at the start. | Owner asked for the rest of Level 1 built the same way. |
| Warm-up: up to three "which kite says…?" rounds on earlier letters, with kites in mixed colours. | A quick recap stops forgetting; mixed colours mean the colour is never the clue. |
| From t, word play is Blend It (tap each kite, then slide along the arrow) followed by Build It (tap kites in order to spell). Letting go of the arrow finishes the blend; a quick tap plays the whole blend. | Reading then spelling, with no way to get stuck. |
| Each lesson picks 2 or 3 reading words (shortest first), one 4-letter word for i and n, and one word to build, at random from the approved lists. | Keeps each lesson to about 8 minutes, grows from 2 to 4 letters, and replays differ. |
| Only words that can be drawn clearly get a "find the picture" step (pin, tap, nap, ants…); words like "at" and "it" are read without one. | No guessing at pictures that can't show the word. |
| In stories, words where the letter makes a different sound are not highlighted: "the" and "them" (th) and the little word "a". | Children tap only real examples of the sound. |
| Tracing order: a is round then down; t is down and curl, then across; p is down, then up and round; i is down, then the dot; n is down, then up, over and down. | Common handwriting teaching order for these letters. |
| Kite Festival quiz: 10 mixed questions (4 "which kite says…?", 3 "which picture starts with…?", 3 "read and find"). Wrong choices fade out with a hint, so every question ends in success. Second-try letters are saved for the parents' area. | Kind by design, and still useful to parents. |
| The quiz opens only when all six letters are done, even if its address is typed in. | It's the end of the level. |
| Parents' area has "Open all of Level 1". | Lets grown-ups try any part without playing through in order. |
| Lessons and the quiz share one layout (PlayLayout). | Same home button, progress dots, Mithu and captions everywhere. |
| Narration for later levels: the general lines (sections A, B, C, F, G, Q) are reused by every level. Each new level needs its own letter sounds, words, actions and stories, recorded by Priyanka. AI narration in her voice only with her separate written consent, and never for letter sounds. Premium levels' audio goes into private storage (Phase 5), never into the repository. | Real recordings sound best and teach sounds correctly; premium content must stay behind the server's access checks. |

## 2026-11-20: Level 1 design and the letter s lesson

| Decision | Reason |
| --- | --- |
| Level 1 design approved as proposed ("Level 1 design" doc): an 8-step lesson per letter, original actions and stories, word play growing from 2 to 4 letters, a Kite Festival quiz. | Owner approved all six suggestions. |
| Build letter s completely first; a, t, p, i, n and the quiz follow once the owner has tried it. | Testing one full lesson with a child before repeating it five times. |
| Level 1 work started with Phase 1 not yet confirmed live, and brought in the Phase 2 pieces it needs (audio player, learning map, parental gate). | Owner asked to continue building while recordings are made. |
| Stand-in voice: Kokoro voice "bf_emma" (sample B), made offline by scripts/generate-voice.py. Mithu's lines are raised three semitones. | Owner chose sample B. Clips are files, so Priyanka's recordings replace them one by one. |
| Stand-in letter sounds are cut from whole words (consonants), stretched from the middle of words (vowels, n), and s is extended with hiss of the same colour. | Voice models add "uh" to isolated sounds. These are approximations, not for real teaching. |
| One source of truth: lessons, lines, sounds and words live in src/content; docs/audio-script.csv is exported from them; each clip's code is its file name. | The recording script and the app can't drift apart. The script now covers all of Level 1 (155 clips). |
| Audio player: Howler.js with one mp3 per clip; audio sprites only if loading becomes slow. | Simple to replace clips one at a time. |
| Priyanka's words show as a caption at the bottom; Mithu's words show in his speech bubble and his beak moves. | Children always know who is speaking. |
| Progress is saved in the browser on this device until accounts exist (Phase 4). Reads and writes are guarded. | Free Level 1 needs no account. Storage can be missing or full. |
| Parental gate: a times-table question with numbers 3 to 9, typed on a keypad. No timers, no lock-out. Stays open 10 minutes, in memory only. The parents' page asks again if opened by its address. | Easy for adults, too hard for 3 to 7 year olds, and kind. |
| Map: kites zig-zag up the sky on an upright phone and run left to right when sideways. One letter unlocks at a time. | Climbing kites show progress. Locked kites explain kindly instead of doing nothing. |
| Tracing is forgiving: a 12-unit tolerance in a 100-unit box, progress kept when the finger lifts, and the Next arrow appears after the first of three rounds. | No child gets stuck on a motor skill. |
| The warm-up step starts from letter a. | Before s there is nothing to recap. |
| Kite Pop shows still kites when the device asks for reduced motion. | The game still works without movement. |
| Pictures are original SVG drawings in public/content/free/images. | Original-assets rule; consistent with Mithu and the kites. |
| Tests have their own TypeScript settings (tsconfig.test.json). | Node-only test helpers stay out of the app's code checks. |

## 2026-11-20: Voice and recordings

| Decision | Reason |
| --- | --- |
| Priyanka records all of the app's spoken audio herself. No synthetic voice in the finished app. | Owner's choice. Real recordings sound natural, and phonics sounds must be spoken by a person. |
| Priyanka speaks as herself (the teacher) for welcome lines, instructions, letter sounds and words. She also voices Mithu's short cheers in a brighter, playful voice. | Owner chose "both": it keeps the "with Priyanka" brand and gives Mithu a character. |
| Accent: Priyanka's natural Indian English. | Owner decision. Replaces the en-IN text-to-speech default. |
| Kokoro (open-source, Apache 2.0) sample voices were tried and set aside. | Owner preferred Priyanka's real voice. The device's text-to-speech stays only as a fallback until her recordings are in. |
| The recording script is docs/audio-script.csv (one row per clip, with the file it becomes), plus a shareable doc for Priyanka. | One list drives both the recording session and the app's audio files. |
| Level 1 = the sounds s, a, t, p, i, n and 18 words made only from them. Stretchy sounds (s, a, i, n) are recorded short and long; bouncy sounds (t, p) short only. | The usual first phonics group. Every word can be blended from sounds the child already knows. |
| Before launch: a written, lawyer-reviewed voice-use agreement with Priyanka. Any AI-generated lines in her voice would need her separate consent. | A voice is personal data under the DPDP Act 2023, and the app is commercial. |

## 2026-11-20: Phase 1 foundations and welcome screen

| Decision | Reason |
| --- | --- |
| Phase 1 ships a real welcome screen instead of a plain "Hello" page, borrowing simple Phase 2 pieces (font, colours, first mascot). | The owner asked to start with the welcome page; a welcome page needs a look. Phase 2 will refine these, not replace them. |
| Spelling style: Indian English (British-style spelling, e.g. "colour"). | No "Owner decisions" section exists yet. This is the default until the owner says otherwise. |
| Placeholder voice: the device's text-to-speech, preferring an en-IN voice, then en-GB. Used only for whole sentences. | Children can't read, so every screen must speak. Real recordings arrive later. Text-to-speech is never used for single letter sounds because it says them wrongly. |
| Sentences are spoken as short lines, one at a time, each shown in a speech bubble. | Easier for young listeners, and the bubble stays small on phones. |
| Sound effects (pop, chime) are generated in code with the Web Audio API. | No sound files needed yet. The Phase 2 audio engine (Howler.js) replaces them. |
| Mascot: Mithu, an original rose-ringed parakeet drawn in SVG for this app. Name and look are a first draft. | Original asset rule. A talking parrot suits a phonics app: parrots repeat sounds. |
| Welcome scene: morning sky, hills by the sea, and patang (Indian paper kites) carrying the letters s, a, t, p. | Gives the app a local identity. s, a, t, p are the usual first phonics letters. |
| Font: Andika, self-hosted through the @fontsource/andika package (SIL Open Font Licence). | Designed for early readers: single-storey "a" and "g", clear letter shapes. Self-hosting means no font requests to Google. |
| Hash router (addresses like .../#/map). | GitHub Pages only serves index.html, so deep links and reloads keep working. |
| Vite base path comes from the VITE_BASE variable, set by the deploy workflow to "/<repo-name>/". | Works whatever the repository is called. |
| Linting with oxlint (the current Vite template default) plus its accessibility rules, instead of ESLint. | Faster, one small config file, and the template now ships with it. |
| Animation library: Motion (the new package name for Framer Motion). | Same library and API as Framer Motion, published as "motion" since 2025. Respects the device's "reduce motion" setting. |
| Node.js 24 in GitHub Actions; project works on Node 22.12 or newer. | Current long-term-support versions. |
| Shared pieces (Mascot, BigButton, SpeechBubble, SkyScene, LetterKite, icons) live in src/components/. | They are used by many features, so they don't belong to one feature folder. |
