/**
 * Tiny sound effects made in code, so we need no sound files yet.
 * The Phase 2 audio engine (Howler.js) will replace these.
 */

type AudioContextConstructor = typeof AudioContext

let context: AudioContext | null = null

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor: AudioContextConstructor | undefined =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext
  if (!Ctor) return null
  context ??= new Ctor()
  if (context.state === 'suspended') void context.resume()
  return context
}

function tone(frequency: number, startDelay: number, length: number, volume: number) {
  const audio = getContext()
  if (!audio) return
  const start = audio.currentTime + startDelay
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(frequency, start)
  oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.6, start + length * 0.5)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  oscillator.connect(gain).connect(audio.destination)
  oscillator.start(start)
  oscillator.stop(start + length + 0.02)
}

/** A soft bubble "pop". A higher pitch gives a higher pop. */
export function playPop(pitch = 1): void {
  tone(480 * pitch, 0, 0.16, 0.22)
}

/** Three rising notes for "Let's go!" moments. */
export function playChime(): void {
  tone(523, 0, 0.18, 0.18)
  tone(659, 0.11, 0.18, 0.18)
  tone(784, 0.22, 0.3, 0.2)
}
