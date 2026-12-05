import { AnimatePresence, motion } from 'motion/react'
import { KiteShape } from '../../components/KiteShape'
import { SpeakerIcon } from '../../components/icons'
import { PictureCard } from '../../components/PictureCard'
import { RoundButton } from '../../components/RoundButton'
import { answerOf, type QuizQuestion } from './quizQuestions'

type QuizQuestionViewProps = {
  question: QuizQuestion
  /** Wrong choices already tried: they fade away, so every question ends in success. */
  removed: string[]
  wobble: string | null
  solved: boolean
  onChoose: (choice: string) => void
  onReplay: () => void
  onTapLetter: (letter: string) => void
}

/** One quiz question: what to listen to or look at, then three choices. */
export function QuizQuestionView({ question, removed, wobble, solved, onChoose, onReplay, onTapLetter }: QuizQuestionViewProps) {
  const answer = answerOf(question)
  const choices = question.choices.filter((c) => !removed.includes(c))

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 short:flex-row short:gap-8">
      {question.kind === 'which-kite' && (
        <RoundButton label="Hear the sound again" onClick={onReplay}>
          <SpeakerIcon className="size-9" />
        </RoundButton>
      )}

      {question.kind === 'starts-with' && (
        <motion.button
          type="button"
          onClick={() => onTapLetter(question.letter)}
          aria-label={`The letter ${question.letter}. Tap to hear its sound.`}
          whileTap={{ scale: 0.92 }}
          className="w-[min(30vw,20dvh,8rem)]"
        >
          <KiteShape letter={question.letter} className="w-full drop-shadow-[0_5px_0_rgba(36,50,74,0.15)]" />
        </motion.button>
      )}

      {question.kind === 'read-find' && (
        <p className="flex gap-1 rounded-3xl bg-white/90 px-5 py-2 text-[min(16vw,12dvh,5rem)] leading-none font-bold text-ink" aria-label={`The word ${question.word}`}>
          {[...question.word].map((letter, i) => (
            <button key={i} type="button" onClick={() => onTapLetter(letter)} aria-label={`Letter ${letter}`} className="rounded-xl px-0.5">
              {letter}
            </button>
          ))}
        </p>
      )}

      <div className="flex flex-wrap justify-center gap-[min(4vw,1.25rem)]">
        <AnimatePresence>
          {choices.map((choice) =>
            question.kind === 'which-kite' ? (
              <motion.button
                key={choice}
                type="button"
                onClick={() => onChoose(choice)}
                aria-label={`Kite with the letter ${choice}`}
                exit={{ scale: 0, opacity: 0 }}
                animate={
                  solved && choice === answer
                    ? { scale: 1.15, y: -12 }
                    : wobble === choice
                      ? { rotate: [0, -12, 12, -6, 6, 0] }
                      : { rotate: 0 }
                }
                className="w-[min(25vw,20dvh,8.5rem)]"
              >
                <KiteShape letter={choice} className="w-full drop-shadow-[0_5px_0_rgba(36,50,74,0.15)]" />
              </motion.button>
            ) : (
              <motion.div key={choice} exit={{ scale: 0, opacity: 0 }}>
                <PictureCard
                  word={choice}
                  found={solved && choice === answer}
                  wobble={wobble === choice}
                  onTap={() => onChoose(choice)}
                  className="w-[min(27vw,21dvh,9.5rem)]"
                />
              </motion.div>
            ),
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
