import { LetterKite } from './LetterKite'

/**
 * Where each earned kite flies. Kites fill these spots in order as the child
 * finishes letters; on phones they stay at the edges, clear of the buttons.
 */
const KITE_SPOTS = [
  'top-[33%] left-[2%] w-[clamp(3.2rem,13vmin,6.5rem)] short:top-[8%] short:left-[2%]',
  'top-[27%] right-[2%] w-[clamp(3.2rem,13vmin,6.5rem)] short:top-[10%] short:right-[3%]',
  'top-[55%] left-[3%] w-[clamp(2.8rem,11vmin,5.5rem)] short:top-[52%] short:left-[4%]',
  'top-[50%] right-[3%] w-[clamp(2.8rem,11vmin,5.5rem)] short:top-[50%] short:right-[5%]',
  'top-[3%] left-[4%] w-[clamp(2.4rem,9vmin,4.5rem)] short:top-[60%] short:left-[22%]',
  'top-[4%] right-[5%] w-[clamp(2.4rem,9vmin,4.5rem)] short:top-[58%] short:right-[22%]',
]

/**
 * The shared background: a morning sky over green hills by the sea.
 * `kites` lists the letters whose kites are flying (the ones the child has earned).
 */
export function SkyScene({ kites = [] }: { kites?: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,var(--color-sky-top)_0%,var(--color-sky-mid)_55%,var(--color-sky-low)_100%)]"
    >
      <Cloud className="absolute top-[7%] left-[-6%] w-[38vmin] opacity-90" />
      <Cloud className="absolute top-[18%] right-[-8%] w-[30vmin] opacity-75" />

      {kites.slice(0, KITE_SPOTS.length).map((letter, i) => (
        <LetterKite key={letter} letter={letter} delay={i * 0.7} className={KITE_SPOTS[i]} />
      ))}

      <Hills />
    </div>
  )
}

function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 90" className={className}>
      <path
        d="M30 80 C8 80 4 54 24 48 C22 26 50 16 66 30 C76 6 120 4 128 32 C146 20 176 30 172 52 C196 54 196 80 172 80 Z"
        fill="#fff"
      />
    </svg>
  )
}

function Hills() {
  return (
    <svg
      viewBox="0 0 400 120"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[16%] w-full short:h-[18%]"
    >
      {/* a strip of sea behind the hills */}
      <rect x="0" y="40" width="400" height="80" fill="#5cc3dd" />
      <path
        d="M0 52 Q20 48 40 52 T80 52 T120 52 T160 52 T200 52 T240 52 T280 52 T320 52 T360 52 T400 52"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.6"
        strokeWidth="2"
      />
      <path d="M0 70 C70 30 150 40 210 64 C270 40 340 34 400 58 L400 120 L0 120 Z" fill="var(--color-hill-back)" />
      <path d="M0 92 C90 62 180 70 250 88 C310 74 360 76 400 84 L400 120 L0 120 Z" fill="var(--color-hill-front)" />
    </svg>
  )
}
