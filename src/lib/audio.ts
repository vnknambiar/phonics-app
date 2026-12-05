import { Howl, Howler } from 'howler'

/**
 * The app's audio player, built on Howler.js (reliable on phones, and it
 * unlocks sound on the first tap automatically).
 * Files are paths inside the site, such as "audio/voice/a1.mp3".
 */

const SAFETY_MS = 20_000
const cache = new Map<string, Howl>()

function urlFor(file: string): string {
  return `${import.meta.env.BASE_URL}${file}`
}

function howlFor(file: string): Howl {
  let howl = cache.get(file)
  if (!howl) {
    howl = new Howl({ src: [urlFor(file)], preload: true })
    cache.set(file, howl)
  }
  return howl
}

/** Start downloading files a screen is about to need, so they play instantly. */
export function preload(files: string[]): void {
  for (const file of files) howlFor(file)
}

/** Plays one file. Resolves true when it has finished, false if it couldn't play. */
export function playFile(file: string): Promise<boolean> {
  const howl = howlFor(file)
  return new Promise((resolve) => {
    let settled = false
    const settle = (played: boolean) => {
      if (settled) return
      settled = true
      window.clearTimeout(safety)
      resolve(played)
    }
    // Never wait for ever, whatever the browser does.
    const safety = window.setTimeout(() => settle(false), SAFETY_MS)

    const start = () => {
      const id = howl.play()
      howl.once('end', () => settle(true), id)
      howl.once('stop', () => settle(true), id)
      howl.once('playerror', () => settle(false), id)
    }

    if (howl.state() === 'loaded') {
      start()
    } else {
      howl.once('load', start)
      howl.once('loaderror', () => settle(false))
      if (howl.state() === 'unloaded') howl.load()
    }
  })
}

/** Stops every sound that is playing. */
export function stopAll(): void {
  Howler.stop()
}
