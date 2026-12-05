import { KITE_COLOURS, type KiteColours } from './kitePalette'

/** Grey kite for letters without colours of their own. */
const PLAIN: KiteColours = { left: '#e7ecf2', right: '#c9d2dd', tail: '#a7b3c2' }

type KiteShapeProps = {
  letter?: string
  /** Draw a star instead of a letter (the quiz kite). */
  star?: boolean
  colours?: KiteColours
  className?: string
}

/** A patang (Indian paper kite) with a letter, or a star, on a white disc. */
export function KiteShape({ letter = '', star = false, colours, className }: KiteShapeProps) {
  const c = colours ?? KITE_COLOURS[star ? 'quiz' : letter] ?? PLAIN
  return (
    <svg viewBox="-50 -56 100 136" className={className} aria-hidden="true">
      <path d="M0 46 L-15 74 L15 74 Z" fill={c.tail} />
      <path d="M0 -52 L-46 0 L0 52 Z" fill={c.left} />
      <path d="M0 -52 L46 0 L0 52 Z" fill={c.right} />
      <path d="M0 -52 L0 52" stroke="#24324a" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M-46 0 Q0 -38 46 0" fill="none" stroke="#24324a" strokeOpacity="0.3" strokeWidth="2.5" />
      <circle cx="0" cy="4" r="23" fill="#fff" />
      {star ? (
        <path
          d="M0 -12 L4.4 -2.6 L14.6 -1.6 L6.9 5.2 L9.2 15.4 L0 10 L-9.2 15.4 L-6.9 5.2 L-14.6 -1.6 L-4.4 -2.6 Z"
          fill="#ffc93c"
          stroke="#d99a00"
          strokeWidth="2"
          strokeLinejoin="round"
          transform="translate(0 3)"
        />
      ) : (
        <text
          x="0"
          y="5"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="36"
          fontWeight="700"
          fill="#24324a"
          fontFamily="Andika, sans-serif"
        >
          {letter}
        </text>
      )}
    </svg>
  )
}
