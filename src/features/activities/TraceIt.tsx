import { motion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { KITE_COLOURS } from '../../components/kitePalette'
import { StarIcon } from '../../components/icons'
import { line } from '../../lib/clips'
import { playPop } from '../../lib/sfx'
import { advance, between, isComplete, type Point } from './traceMath'
import type { StepProps } from './types'

const ROUNDS = 3
const SAMPLE_STEP = 2

/**
 * Trace it: the child traces the letter with a finger, three times:
 * with arrows, then with a faded guide, then with dots only.
 * The Next arrow appears after the first round, so no child gets stuck.
 */
export function TraceIt({ lesson, say, cheer, onDone }: StepProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const [samples, setSamples] = useState<Point[][]>([])
  const [round, setRound] = useState(0)
  const [stroke, setStroke] = useState(0)
  const [covered, setCovered] = useState(0)
  const [roundComplete, setRoundComplete] = useState(false)
  const live = useRef({ stroke: 0, covered: 0, drawing: false, last: null as Point | null, locked: false })
  const colour = KITE_COLOURS[lesson.letter]?.right ?? '#2fb36b'

  // Turn each stroke into points every 2 units, to follow the finger against.
  useLayoutEffect(() => {
    setSamples(
      pathRefs.current.map((path) => {
        if (!path) return []
        const total = path.getTotalLength()
        const count = Math.max(2, Math.ceil(total / SAMPLE_STEP))
        return Array.from({ length: count + 1 }, (_, i) => {
          const p = path.getPointAtLength((total * i) / count)
          return { x: p.x, y: p.y }
        })
      }),
    )
  }, [lesson])

  useEffect(() => {
    void say(line('traceStart'))
  }, [say])

  const toLetterBox = (event: PointerEvent<SVGSVGElement>): Point | null => {
    const svg = svgRef.current
    const matrix = svg?.getScreenCTM()
    if (!svg || !matrix) return null
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    return { x: p.x, y: p.y }
  }

  const finishRound = () => {
    const state = live.current
    state.locked = true
    setRoundComplete(true)
    playPop(1.4)
    if (round === 0) onDone()
    window.setTimeout(() => {
      if (round + 1 < ROUNDS) {
        state.stroke = 0
        state.covered = 0
        state.locked = false
        setStroke(0)
        setCovered(0)
        setRoundComplete(false)
        setRound(round + 1)
        void say(line(round === 0 ? 'traceAgain' : 'traceDots'))
      } else {
        void cheer()
      }
    }, 900)
  }

  const follow = (finger: Point) => {
    const state = live.current
    const strokeSamples = samples[state.stroke]
    if (state.locked || !strokeSamples) return
    state.covered = advance(strokeSamples, state.covered, finger)
    if (isComplete(strokeSamples, state.covered)) {
      if (state.stroke + 1 < samples.length) {
        state.stroke += 1
        state.covered = 0
        setStroke(state.stroke)
        playPop(1.2)
      } else {
        finishRound()
      }
    }
  }

  const handleDown = (event: PointerEvent<SVGSVGElement>) => {
    const finger = toLetterBox(event)
    if (!finger) return
    event.currentTarget.setPointerCapture(event.pointerId)
    live.current.drawing = true
    live.current.last = finger
    follow(finger)
    setCovered(live.current.covered)
  }

  const handleMove = (event: PointerEvent<SVGSVGElement>) => {
    const state = live.current
    const finger = toLetterBox(event)
    if (!state.drawing || !finger) return
    for (const point of between(state.last ?? finger, finger)) follow(point)
    state.last = finger
    setCovered(state.covered)
  }

  const handleUp = () => {
    live.current.drawing = false
  }

  const guideOpacity = round === 0 ? 1 : round === 1 ? 0.45 : 0
  const start = samples[stroke]?.[0]
  /** How much of stroke i is traced, from 0 to 1. */
  const tracedAmount = (i: number) => {
    if (roundComplete || i < stroke) return 1
    if (i > stroke) return 0
    return covered / Math.max(1, samples[i]?.length ?? 1)
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-2" aria-label={`Round ${round + 1} of ${ROUNDS}`}>
        {Array.from({ length: ROUNDS }, (_, i) => (
          <StarIcon
            key={i}
            className={`size-9 ${i < round || (i === round && roundComplete) ? 'text-mango' : 'text-white/70'}`}
          />
        ))}
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 100 130"
        role="img"
        aria-label={`Trace the letter ${lesson.letter}`}
        className="h-[min(50dvh,78vw)] w-auto touch-none rounded-[2rem] bg-white/80 shadow-[0_6px_0_rgba(36,50,74,0.12)]"
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleUp}
      >
        {/* handwriting lines */}
        <line x1="6" x2="94" y1="29" y2="29" stroke="#9fd8e6" strokeWidth="0.8" strokeDasharray="3 3" />
        <line x1="6" x2="94" y1="96" y2="96" stroke="#9fd8e6" strokeWidth="1.2" />

        {lesson.strokes.map((d, i) => (
          <g key={i}>
            <path
              ref={(el) => {
                pathRefs.current[i] = el
              }}
              d={d}
              fill="none"
              stroke="#e3f3f7"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={guideOpacity}
            />
            {round === 0 && (
              <path d={d} fill="none" stroke="#24324a" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 3" />
            )}
            {round === 2 && (
              <path d={d} fill="none" stroke="#24324a" strokeOpacity="0.45" strokeWidth="3.5" strokeDasharray="0.1 7" strokeLinecap="round" />
            )}
            {/* the part the child has traced */}
            <TracedPart d={d} colour={colour} amount={tracedAmount(i)} />
          </g>
        ))}

        {round === 0 && samples[stroke] && <DirectionArrows points={samples[stroke]} />}

        {start && !roundComplete && (
          <motion.circle
            cx={start.x}
            cy={start.y}
            r="6"
            fill="#2fb36b"
            stroke="#fff"
            strokeWidth="2"
            animate={{ r: [6, 8, 6] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        )}
      </svg>
    </div>
  )
}

function TracedPart({ d, colour, amount }: { d: string; colour: string; amount: number }) {
  if (amount <= 0) return null
  return (
    <path
      d={d}
      fill="none"
      stroke={colour}
      strokeWidth="11"
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={amount >= 1 ? undefined : `${amount} 1`}
    />
  )
}

/** Small chevrons along the stroke showing which way to go. */
function DirectionArrows({ points }: { points: Point[] }) {
  const marks = [0.22, 0.5, 0.78].map((t) => {
    const i = Math.min(points.length - 2, Math.floor(points.length * t))
    const a = points[i]
    const b = points[i + 1]
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
    return { x: a.x, y: a.y, angle }
  })
  return (
    <g fill="none" stroke="#24324a" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {marks.map((m, i) => (
        <path key={i} d="M -2.5 -3 L 1.5 0 L -2.5 3" transform={`translate(${m.x} ${m.y}) rotate(${m.angle})`} />
      ))}
    </g>
  )
}

