import { useEffect, useState } from 'react'
import { SpeakerIcon } from '../../components/icons'
import { PictureCard } from '../../components/PictureCard'
import { RoundButton } from '../../components/RoundButton'
import { line, word, wordInSounds } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import { shuffle, type StepProps } from './types'

/**
 * Mithu Talk (word play before reading starts): Mithu says a word one sound
 * at a time, "s… u… n", and the child taps the matching picture.
 * This trains blending by ear before children can read.
 * Each round lists the answer first, then the other pictures.
 */
export function MithuTalk({ lesson, say, cheer, onDone }: StepProps) {
  const rounds = lesson.wordPlay.kind === 'mithu-talk' ? lesson.wordPlay.rounds : []
  const [order] = useState(() => rounds.map((round) => shuffle(round)))
  const [round, setRound] = useState(0)
  const [solved, setSolved] = useState(false)
  const [wobble, setWobble] = useState<string | null>(null)
  const answer = rounds[round]?.[0]

  useEffect(() => {
    if (!answer) return
    void say(round === 0 ? [line('mithuTalkIntro'), wordInSounds(answer)] : [wordInSounds(answer)])
  }, [answer, round, say])

  const tap = async (picture: string) => {
    if (solved || !answer) return
    if (picture !== answer) {
      playPop(0.7)
      setWobble(picture)
      window.setTimeout(() => setWobble(null), 500)
      await say([word(picture), line('goodTry'), wordInSounds(answer)])
      return
    }
    setSolved(true)
    playPop(1.4)
    await say(word(answer))
    await cheer()
    if (round + 1 < rounds.length) {
      setSolved(false)
      setRound(round + 1)
    } else {
      onDone()
    }
  }

  if (!answer) return null

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 short:flex-row short:gap-8">
      <RoundButton label="Hear Mithu again" onClick={() => void say(wordInSounds(answer))}>
        <SpeakerIcon className="size-9" />
      </RoundButton>
      <div className="flex flex-wrap justify-center gap-[min(5vw,1.5rem)]">
        {order[round].map((picture) => (
          <PictureCard
            key={`${round}-${picture}`}
            word={picture}
            found={solved && picture === answer}
            wobble={wobble === picture}
            onTap={() => void tap(picture)}
            className="w-[min(40vw,30dvh,13rem)] short:w-[min(26vw,46dvh)]"
          />
        ))}
      </div>
      <div className="flex gap-2" aria-label={`Round ${round + 1} of ${rounds.length}`}>
        {rounds.map((_, i) => (
          <span key={i} className={`size-3 rounded-full ${i <= round ? 'bg-ink/70' : 'bg-white/80'}`} />
        ))}
      </div>
    </div>
  )
}
