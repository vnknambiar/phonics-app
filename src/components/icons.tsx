// Simple icons drawn for this app. Children read pictures before words.

type IconProps = { className?: string }

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M17 11.5 C17 9.5 19.2 8.3 20.9 9.4 L37.6 20.6 C39.1 21.6 39.1 23.9 37.6 24.9 L20.9 36.1 C19.2 37.2 17 36 17 34 Z"
        fill="currentColor"
        transform="translate(-2 1)"
      />
    </svg>
  )
}

export function HomeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 8 L42 23 C43.2 24 42.5 26 41 26 H37 V38 C37 39.7 35.7 41 34 41 H28 V31 H20 V41 H14 C12.3 41 11 39.7 11 38 V26 H7 C5.5 26 4.8 24 6 23 Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M10 24 H34 M24 12 L36 24 L24 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SpeakerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M8 19 H15 L25 10 V38 L15 29 H8 Z" fill="currentColor" strokeLinejoin="round" />
      <path
        d="M31 17 C34 20 34 28 31 31 M36 12 C42 18 42 30 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 5 L29.6 17.2 L42.8 18.6 L32.9 27.5 L35.8 40.6 L24 33.8 L12.2 40.6 L15.1 27.5 L5.2 18.6 L18.4 17.2 Z"
        fill="currentColor"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M14 14 L34 34 M34 14 L14 34" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

/** Two figures, one tall and one small: "grown-ups". */
export function GrownUpIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="18" cy="11" r="6" fill="currentColor" />
      <path d="M9 42 V27 C9 21 13 19 18 19 C23 19 27 21 27 27 V42 Z" fill="currentColor" />
      <circle cx="35" cy="22" r="4.5" fill="currentColor" />
      <path d="M29 42 V34 C29 30 31.5 29 35 29 C38.5 29 41 30 41 34 V42 Z" fill="currentColor" />
    </svg>
  )
}

export function BackspaceIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M17 11 H40 C41.7 11 43 12.3 43 14 V34 C43 35.7 41.7 37 40 37 H17 L5 24 Z" fill="currentColor" />
      <path d="M23 18 L35 30 M35 18 L23 30" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
