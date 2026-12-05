# Smile and Spell with Priyanka

A phonics app that teaches children aged 3 to 7 to hear, read and blend English letter sounds.

Current stage: **all of Level 1 is playable**: welcome screen, learning map, parental gate, the six letters s, a, t, p, i, n and the Kite Festival quiz. The voice is a stand-in until Priyanka's recordings arrive.

## See it on your own computer

You need Node.js version 22.12 or newer. Download the "LTS" version from https://nodejs.org and install it.

1. Open a terminal in this folder.
   - Windows: open the folder in File Explorer, click the address bar, type `cmd` and press Enter.
   - Mac: right-click the folder in Finder and choose "New Terminal at Folder".
2. Type `npm install` and press Enter. This downloads the building blocks (a minute or two, first time only).
3. Type `npm run dev` and press Enter.
4. Open the address it prints, usually http://localhost:5173, in Chrome.
5. To stop it, click the terminal and press Ctrl+C.

## Put it online with GitHub Pages

GitHub Pages is free for public repositories. That's safe: paid lessons will never be stored in this repository.

1. **Create the repository.** Sign in at https://github.com. Click **+** (top right) > **New repository**. Name it `phonics-app`, choose **Public**, leave "Add a README" unticked, and click **Create repository**.
2. **Upload the code.** On the new, empty repository page, click **uploading an existing file**. Drag in everything from this folder, including the hidden `.github` folder:
   - Mac: in Finder press Cmd+Shift+. (full stop) to show hidden folders.
   - Windows: in File Explorer choose View > Show > Hidden items.
   - Don't upload `node_modules` or `dist` if you have them.

   Click **Commit changes**.
3. **Switch on Pages.** Go to **Settings** > **Pages** (left menu). Under "Build and deployment", set **Source** to **GitHub Actions**.
4. **Publish.** Go to the **Actions** tab. The first run may show a red ✗ because Pages wasn't switched on yet; that's expected. Click **Deploy to GitHub Pages** > **Run workflow** > **Run workflow**. Wait for the green ✓ (about two minutes).
5. **Open the app** at `https://<your-github-username>.github.io/phonics-app/`.

From now on, every change that reaches the `main` branch is published automatically.

## What to check

- **Welcome:** tap anywhere and Priyanka says hello; tap Mithu and he answers. Tap **Let's play**.
- **Map:** the s kite glows; the others are pale until it's their turn. Tap a pale kite and Priyanka explains it's not ready yet.
- **Each letter (about 8 minutes):**
  1. Warm-up (from letter a): tap the kite that makes the sound you hear.
  2. Meet the sound: hear it, then copy the hand action in the moving picture.
  3. Story time: after each line, tap the shining letters.
  4. Trace it: trace the letter three times (arrows, faded guide, dots).
  5. Sound Hunt: tap the pictures that start with the sound.
  6. Kite Pop: pop five kites with the letter.
  7. Word play: for s and a, Mithu says a word in sounds and you pick the picture. From t, tap each letter kite, slide along the arrow to blend the word, then spell a word by tapping kites.
  8. Reward: the letter's kite flies up and joins the welcome screen sky.
- **Kite Festival quiz:** once all six letters are done, the star kite at the top of the map opens a 10-question quiz and a certificate.
- **Grown-ups button** (top right of the map): answer the times-table question to open the parents' area. There you can see progress and quiz results, **open all of Level 1** to try any part, or start again.

The yellow arrow appears when a step is finished. If you hear no voice, check the phone isn't on silent. On iPhone and iPad, the ring/silent switch also mutes web sounds.

The voice is a stand-in made with the Kokoro voice model. Letter sounds are approximate; Priyanka's recordings will replace every clip file by file.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the app on your computer and refreshes as files change |
| `npm run lint` | Checks the code for common mistakes |
| `npm test` | Runs the automatic tests |
| `npm run build` | Builds the finished site into the `dist` folder |
| `npm run preview` | Shows the built site, as it will look online |
| `node --experimental-strip-types scripts/export-audio-script.ts` | Rewrites `docs/audio-script.csv`, the list of every clip to record |
| `python3 scripts/generate-voice.py --model <folder>` | Makes stand-in clips for any that are missing (see the notes at the top of the script) |

## Replacing stand-in audio with Priyanka's recordings

Each clip in `docs/audio-script.csv` has a code (A1, D2, Ls3…) and a file path. Put Priyanka's recording at that path, with the same name, as an mp3, and the app plays it. Claude can do the cutting, cleaning and naming for you.

## Folder guide

```
src/
  app/              list of screens (routes) and the router
  components/       shared pieces: Mithu, buttons, captions, sky, kites, pictures, icons
  content/          Level 1 lessons, every spoken line, sounds and words
  features/
    welcome/        the welcome screen and its bouncy title
    map/            the learning map with the six letter kites and the quiz kite
    lesson/         the lesson player that runs the steps in order
    activities/     warm-up, Meet the sound, Story time, Trace it, Sound Hunt, Kite Pop,
                    Mithu Talk, Blend It and Build It; actions/ holds the hand-action pictures
    quiz/           the Kite Festival quiz and certificate
    rewards/        the kite reward at the end of a letter
    auth/           the parental gate
    parent/         the parents' area
  lib/              audio player, voice, progress saving, sound effects
  test/             test setup
public/
  audio/voice/      spoken lines (stand-ins for now)
  content/free/     Level 1 letter sounds, words and pictures (free for everyone)
scripts/            recording-script export and stand-in voice maker
docs/               DECISIONS.md and audio-script.csv
.github/workflows/  the automatic publish to GitHub Pages
```
