import { useCallback, useEffect, useRef, useState } from 'react'
import type { Clip } from '../content/types'
import { playFile, stopAll } from './audio'
import { speak, stopSpeaking } from './speech'

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

/** Timings the tests can shorten. */
export const voiceTiming = {
  /** How long to leave words on screen when no voice could play them. */
  readingPause: (clip: Clip) => (clip.text ? 1200 + clip.text.length * 40 : 400),
  /** How long captions stay after the voice stops. */
  captionLinger: 2500,
}

/**
 * Lets a screen speak. say() plays clips one after another:
 * - Priyanka's words appear as a caption at the bottom of the screen;
 * - Mithu's words appear in his speech bubble, and his beak moves.
 * If a recording can't play, sentences fall back to the device's voice.
 * Letter sounds never do, because text-to-speech says them wrongly.
 */
export function useVoice() {
  const [caption, setCaption] = useState<string | null>(null)
  const [mithuLine, setMithuLine] = useState<string | null>(null)
  const [talking, setTalking] = useState(false)
  const [mithuTalking, setMithuTalking] = useState(false)
  const turn = useRef(0)
  const hideTimer = useRef<number | undefined>(undefined)

  /** Speaks the clips in order. Resolves true if it finished without being interrupted. */
  const say = useCallback(async (input: Clip | Clip[]): Promise<boolean> => {
    const myTurn = ++turn.current
    const stillMine = () => turn.current === myTurn
    window.clearTimeout(hideTimer.current)
    stopAll()
    stopSpeaking()
    setTalking(true)

    const clips = Array.isArray(input) ? input : [input]
    for (const [index, clip] of clips.entries()) {
      if (index > 0) {
        const nextToSound = clip.kind === 'sound' || clips[index - 1].kind === 'sound'
        await wait(nextToSound ? 150 : 250)
      }
      if (!stillMine()) return false

      if (clip.text && clip.speaker === 'mithu') {
        setMithuLine(clip.text)
        setCaption(null)
      } else if (clip.text) {
        setCaption(clip.text)
        setMithuLine(null)
      }
      setMithuTalking(clip.speaker === 'mithu')

      let played = await playFile(clip.file)
      if (!played && stillMine() && clip.text && clip.kind !== 'sound') played = await speak(clip.text)
      if (!played && stillMine()) await wait(voiceTiming.readingPause(clip))
      if (!stillMine()) return false
    }

    setTalking(false)
    setMithuTalking(false)
    hideTimer.current = window.setTimeout(() => {
      if (stillMine()) {
        setCaption(null)
        setMithuLine(null)
      }
    }, voiceTiming.captionLinger)
    return true
  }, [])

  /** Stops talking straight away. */
  const hush = useCallback(() => {
    turn.current++
    stopAll()
    stopSpeaking()
    setTalking(false)
    setMithuTalking(false)
  }, [])

  // Stop talking when the child leaves the screen.
  useEffect(
    () => () => {
      turn.current++
      window.clearTimeout(hideTimer.current)
      stopAll()
      stopSpeaking()
    },
    [],
  )

  return { say, hush, caption, mithuLine, talking, mithuTalking }
}
