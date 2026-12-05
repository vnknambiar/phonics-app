/** Each Level 1 letter has its own kite colours, used everywhere the letter appears. */

export interface KiteColours {
  left: string
  right: string
  tail: string
}

export const KITE_COLOURS: Record<string, KiteColours> = {
  s: { left: '#ff7aa8', right: '#d9376e', tail: '#ffc93c' },
  a: { left: '#ffc93c', right: '#ff9f43', tail: '#1f7fb8' },
  t: { left: '#4fb3f0', right: '#1f7fb8', tail: '#ff6b4a' },
  p: { left: '#5fd08a', right: '#2fb36b', tail: '#d9376e' },
  i: { left: '#b39af0', right: '#7b5cd6', tail: '#ffc93c' },
  n: { left: '#5fd9c8', right: '#159a88', tail: '#ff6b4a' },
  quiz: { left: '#ffc93c', right: '#ff6b4a', tail: '#d9376e' },
}

/** Colour sets for games where colour must not give the answer away. */
export const MIXED_COLOURS: KiteColours[] = Object.values(KITE_COLOURS)
