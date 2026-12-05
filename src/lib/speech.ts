/**
 * Stand-in voice for whole sentences such as greetings and instructions.
 *
 * It uses the device's built-in text-to-speech until Priyanka's recordings
 * are ready (audio engine in Phase 2, real recordings in Phase 9).
 *
 * Never use this for single letter sounds like /s/ or /a/:
 * text-to-speech says them wrongly. Those will always be recordings.
 */

// Voices we prefer, best first: Indian English, then British, then any English.
const PREFERRED_LANGS = ['en-in', 'en-gb', 'en-au', 'en-us']

export function canSpeak(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  )
}

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  const normalise = (lang: string) => lang.replace('_', '-').toLowerCase()
  for (const lang of PREFERRED_LANGS) {
    const match = voices.find((voice) => normalise(voice.lang) === lang)
    if (match) return match
  }
  return voices.find((voice) => normalise(voice.lang).startsWith('en')) ?? null
}

// Some browsers load their voice list a moment after the page opens.
if (canSpeak()) {
  window.speechSynthesis.getVoices()
}

/**
 * Speaks a sentence. The promise finishes when speaking stops:
 * true if the device spoke it, false if there was no voice or it failed.
 */
export function speak(text: string): Promise<boolean> {
  if (!canSpeak()) return Promise.resolve(false)

  const synth = window.speechSynthesis
  synth.cancel()

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text)
    const voice = pickVoice()
    if (voice) {
      utterance.voice = voice
      utterance.lang = voice.lang
    } else {
      utterance.lang = 'en-IN'
    }
    utterance.rate = 0.92 // a little slower, for young ears
    utterance.pitch = 1.15 // a little brighter, for a friendly parrot

    let finished = false
    const finish = (spoken: boolean) => {
      if (finished) return
      finished = true
      window.clearTimeout(safetyTimer)
      resolve(spoken)
    }
    // A few browsers never report that speaking ended, so stop waiting after a while.
    const safetyTimer = window.setTimeout(() => finish(true), 2000 + text.length * 90)
    utterance.onend = () => finish(true)
    utterance.onerror = () => finish(false)

    synth.speak(utterance)
  })
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel()
}
