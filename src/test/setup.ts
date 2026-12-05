import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import { voiceTiming } from '../lib/useVoice'

// The test browser can't play sound, so the audio player reports "couldn't play"
// straight away and the voice moves on without waiting.
vi.mock('../lib/audio', () => ({
  playFile: async () => false,
  preload: () => {},
  stopAll: () => {},
}))
voiceTiming.readingPause = () => 0
voiceTiming.captionLinger = 0

// Clear the screen between tests so one test can't see another's buttons.
afterEach(() => {
  cleanup()
  window.localStorage.clear()
})

// The test browser (jsdom) has no matchMedia, which the animation library asks for.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}
