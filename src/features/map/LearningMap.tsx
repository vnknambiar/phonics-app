import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Caption } from '../../components/Caption'
import { GrownUpIcon, HomeIcon } from '../../components/icons'
import { RoundButton } from '../../components/RoundButton'
import { SkyScene } from '../../components/SkyScene'
import { LEVEL_1 } from '../../content/level1'
import { line } from '../../lib/clips'
import { kiteStates, loadProgress, type KiteState } from '../../lib/progress'
import { playChime } from '../../lib/sfx'
import { useLandscape } from '../../lib/useLandscape'
import { useVoice } from '../../lib/useVoice'
import { ParentalGate } from '../auth/ParentalGate'
import { MapKite } from './MapKite'

// Where the kites sit (percent of the play area): a zig-zag climbing up the sky
// on an upright phone, or left to right when the screen is sideways.
const UPRIGHT = [[26, 90], [72, 76], [28, 62], [72, 48], [28, 34], [72, 20], [50, 6]]
const SIDEWAYS = [[7, 74], [21, 36], [35, 74], [49, 36], [63, 74], [77, 36], [92, 60]]

/** The Level 1 map: six letter kites and the Kite Festival quiz. */
export function LearningMap() {
  const navigate = useNavigate()
  const voice = useVoice()
  const { say } = voice
  const landscape = useLandscape()
  const [progress] = useState(loadProgress)
  const [gate, setGate] = useState(false)
  const states = kiteStates(LEVEL_1, progress)
  const spots = landscape ? SIDEWAYS : UPRIGHT

  useEffect(() => {
    void say(line(progress.lettersDone.length > 0 ? 'mapPick' : 'mapStart'))
  }, [say, progress])

  const tapKite = (letter: string | null, state: KiteState) => {
    if (state === 'next' || state === 'done') {
      playChime()
      navigate(letter ? `/level-1/${letter}` : '/level-1/quiz')
    } else if (state === 'soon') {
      void say(line('kiteSoon'))
    } else {
      void say(line('kiteLocked'))
    }
  }

  const stringPath = spots.map(([x, y]) => `${x},${y}`).join(' ')

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <SkyScene />

      <header className="relative z-20 flex items-center justify-between px-4 pt-[max(env(safe-area-inset-top),0.75rem)]">
        <RoundButton label="Back to the start" onClick={() => navigate('/')}>
          <HomeIcon className="size-9" />
        </RoundButton>
        <h1 className="rounded-full bg-white/85 px-5 py-1.5 text-xl font-bold text-ink shadow-[0_4px_0_rgba(36,50,74,0.12)]">
          Level 1
        </h1>
        <button
          type="button"
          onClick={() => setGate(true)}
          className="flex h-12 items-center gap-1.5 rounded-full bg-white/70 px-3 text-sm font-bold text-ink"
        >
          <GrownUpIcon className="size-6" />
          Grown-ups
        </button>
      </header>

      {/* The play area, kept clear of the header and the hills. */}
      <section aria-label="Level 1 kites" className="absolute inset-x-[4%] top-[15%] bottom-[9%] z-10 short:top-[20%] short:bottom-[12%]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <polyline
            points={stringPath}
            fill="none"
            stroke="#24324a"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeDasharray="2 7"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {LEVEL_1.map((lesson, i) => (
          <MapKite
            key={lesson.letter}
            letter={lesson.letter}
            state={states.letters[lesson.letter]}
            label={`Letter ${lesson.letter}`}
            x={spots[i][0]}
            y={spots[i][1]}
            onTap={() => tapKite(lesson.letter, states.letters[lesson.letter])}
          />
        ))}
        <MapKite
          star
          big
          state={states.quiz}
          label="Kite Festival quiz"
          x={spots[6][0]}
          y={spots[6][1]}
          onTap={() => tapKite(null, states.quiz)}
        />
      </section>

      <Caption text={voice.caption} />

      {gate && (
        <ParentalGate
          onPass={() => {
            setGate(false)
            navigate('/parents')
          }}
          onCancel={() => setGate(false)}
        />
      )}
    </main>
  )
}
