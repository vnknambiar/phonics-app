import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { PlayLayout } from '../../components/PlayLayout'
import { LEVEL_1, findLesson } from '../../content/level1'
import type { LetterLesson } from '../../content/types'
import { preload } from '../../lib/audio'
import { CHEER_LINES, lessonFiles, lessonPictures, line } from '../../lib/clips'
import { useVoice } from '../../lib/useVoice'
import { KitePop } from '../activities/KitePop'
import { MeetSound } from '../activities/MeetSound'
import { MithuTalk } from '../activities/MithuTalk'
import { SoundHunt } from '../activities/SoundHunt'
import { StoryTime } from '../activities/StoryTime'
import { TraceIt } from '../activities/TraceIt'
import type { StepProps } from '../activities/types'
import { WarmUp } from '../activities/WarmUp'
import { WordWorkshop } from '../activities/WordWorkshop'
import { KiteReward } from '../rewards/KiteReward'

type StepName = 'warmup' | 'meet' | 'story' | 'trace' | 'hunt' | 'pop' | 'words' | 'reward'

// Word play is Mithu Talk before reading starts (s, a), then Blend It and Build It.
const VIEWS: Record<Exclude<StepName, 'words'> | 'mithuTalk' | 'workshop', ComponentType<StepProps>> = {
  warmup: WarmUp,
  meet: MeetSound,
  story: StoryTime,
  trace: TraceIt,
  hunt: SoundHunt,
  pop: KitePop,
  mithuTalk: MithuTalk,
  workshop: WordWorkshop,
  reward: KiteReward,
}

/** The order of a lesson. Every letter after the first starts with a warm-up. */
function stepsFor(lesson: LetterLesson): StepName[] {
  const first = LEVEL_1[0].letter === lesson.letter
  return [...(first ? [] : (['warmup'] as StepName[])), 'meet', 'story', 'trace', 'hunt', 'pop', 'words', 'reward']
}

/** Opens /level-1/<letter>; letters that aren't ready go back to the map. */
export function LessonPage() {
  const { letter } = useParams()
  const lesson = findLesson(letter)
  if (!lesson || !lesson.ready) return <Navigate to="/map" replace />
  return <LessonPlayer key={lesson.letter} lesson={lesson} />
}

function LessonPlayer({ lesson }: { lesson: LetterLesson }) {
  const navigate = useNavigate()
  const voice = useVoice()
  const { say, talking } = voice
  const steps = useMemo(() => stepsFor(lesson), [lesson])
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(false)
  const [cheers, setCheers] = useState(0)
  const nudged = useRef(false)
  const step = steps[index]
  const View = VIEWS[step === 'words' ? (lesson.wordPlay.kind === 'mithu-talk' ? 'mithuTalk' : 'workshop') : step]

  // Fetch the lesson's sounds and pictures early, so nothing waits later.
  useEffect(() => {
    preload(lessonFiles(lesson))
    for (const src of lessonPictures(lesson)) {
      const img = new Image()
      img.src = `${import.meta.env.BASE_URL}${src}`
    }
  }, [lesson])

  const cheer = useCallback(() => {
    setCheers((count) => count + 1)
    return say(line(CHEER_LINES[Math.floor(Math.random() * CHEER_LINES.length)]))
  }, [say])

  const onDone = useCallback(() => setDone(true), [])

  // If the Next arrow waits a while, Priyanka points it out once.
  useEffect(() => {
    if (!done || talking || nudged.current) return
    const timer = window.setTimeout(() => {
      nudged.current = true
      void say(line('tapArrow'))
    }, 6000)
    return () => window.clearTimeout(timer)
  }, [done, talking, say])

  const next = () => {
    voice.hush()
    nudged.current = false
    setDone(false)
    setIndex((i) => Math.min(i + 1, steps.length - 1))
  }

  return (
    <PlayLayout
      steps={{ count: steps.length, current: index }}
      onHome={() => navigate('/map')}
      caption={voice.caption}
      mithuLine={voice.mithuLine}
      mithuTalking={voice.mithuTalking}
      cheers={cheers}
      onNext={done && step !== 'reward' ? next : undefined}
    >
      <View key={step} lesson={lesson} say={say} cheer={cheer} onDone={onDone} />
    </PlayLayout>
  )
}
