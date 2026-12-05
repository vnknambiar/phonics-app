import { useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { PlayLayout } from '../../components/PlayLayout'
import { LEVEL_1, findLesson } from '../../content/level1'
import { pictureFile, wordFile } from '../../content/words'
import { preload } from '../../lib/audio'
import { CHEER_LINES, letterSound, line, modelSound, word } from '../../lib/clips'
import { loadProgress, markQuizDone } from '../../lib/progress'
import { playPop } from '../../lib/sfx'
import { useVoice } from '../../lib/useVoice'
import { QuizCertificate } from './QuizCertificate'
import { QuizQuestionView } from './QuizQuestionView'
import { answerOf, buildQuiz, type QuizQuestion } from './quizQuestions'

const soundOf = (letter: string) => {
  const lesson = findLesson(letter)
  return lesson ? modelSound(lesson) : [letterSound(letter)]
}

/** Opens the quiz once all six letters are done; otherwise back to the map. */
export function QuizPage() {
  const [progress] = useState(loadProgress)
  const allDone = LEVEL_1.every((l) => progress.lettersDone.includes(l.letter))
  if (!allDone) return <Navigate to="/map" replace />
  return <QuizPlayer />
}

/**
 * The Kite Festival quiz. A wrong choice wiggles and fades away while
 * Priyanka gives a hint, so every question ends with the child getting it right.
 * Answers that needed a second try are saved for the parents' area.
 */
function QuizPlayer() {
  const navigate = useNavigate()
  const voice = useVoice()
  const { say } = voice
  const [questions] = useState(buildQuiz)
  const [index, setIndex] = useState(0)
  const [removed, setRemoved] = useState<string[]>([])
  const [wobble, setWobble] = useState<string | null>(null)
  const [solved, setSolved] = useState(false)
  const [finished, setFinished] = useState(false)
  const [cheers, setCheers] = useState(0)
  const misses = useRef<string[]>([])
  const missedThis = useRef(false)
  const question: QuizQuestion | undefined = questions[index]

  useEffect(() => {
    const files = questions.flatMap((q) => q.choices.map(wordFile))
    preload([...files, ...LEVEL_1.map((l) => modelSound(l)[0].file)])
    for (const q of questions) {
      if (q.kind === 'which-kite') continue
      for (const c of q.choices) new Image().src = `${import.meta.env.BASE_URL}${pictureFile(c)}`
    }
  }, [questions])

  const cheer = useCallback(() => {
    setCheers((count) => count + 1)
    return say(line(CHEER_LINES[Math.floor(Math.random() * CHEER_LINES.length)]))
  }, [say])

  const prompt = useCallback(() => {
    if (!question) return
    if (question.kind === 'which-kite') {
      void say([...(index === 0 ? [line('quizStart')] : []), line('quizWhichKite'), ...soundOf(question.letter)])
    } else if (question.kind === 'starts-with') {
      void say([line('quizStartsWith'), ...soundOf(question.letter)])
    } else {
      void say(line('quizReadFind'))
    }
  }, [question, index, say])

  useEffect(() => {
    if (!finished) prompt()
  }, [prompt, finished])

  const choose = async (choice: string) => {
    if (solved || !question) return
    const answer = answerOf(question)
    if (choice !== answer) {
      missedThis.current = true
      playPop(0.6)
      setWobble(choice)
      window.setTimeout(() => {
        setWobble(null)
        setRemoved((current) => [...current, choice])
      }, 450)
      if (question.kind === 'read-find') void say([...question.word].map((l) => letterSound(l)))
      else if (question.kind === 'starts-with') void say([word(choice), ...soundOf(question.letter)])
      else void say(soundOf(question.letter))
      return
    }
    if (missedThis.current && question.kind !== 'read-find') misses.current.push(question.letter)
    setSolved(true)
    playPop(1.4)
    await say(question.kind === 'which-kite' ? soundOf(answer) : [word(answer)])
    await cheer()
    if (index + 1 < questions.length) {
      missedThis.current = false
      setRemoved([])
      setSolved(false)
      setIndex(index + 1)
    } else {
      markQuizDone(misses.current)
      setFinished(true)
    }
  }

  const tapLetter = (letter: string) => {
    void say(question?.kind === 'starts-with' ? soundOf(letter) : letterSound(letter))
  }

  return (
    <PlayLayout
      steps={{ count: questions.length, current: finished ? questions.length - 1 : index }}
      onHome={() => navigate('/map')}
      caption={voice.caption}
      mithuLine={voice.mithuLine}
      mithuTalking={voice.mithuTalking}
      cheers={cheers}
    >
      {finished || !question ? (
        <QuizCertificate say={say} cheer={cheer} />
      ) : (
        <QuizQuestionView
          key={index}
          question={question}
          removed={removed}
          wobble={wobble}
          solved={solved}
          onChoose={(choice) => void choose(choice)}
          onReplay={prompt}
          onTapLetter={tapLetter}
        />
      )}
    </PlayLayout>
  )
}
