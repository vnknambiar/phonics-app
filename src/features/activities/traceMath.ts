// The maths behind finger tracing, kept apart from the screen so it can be tested.

export interface Point {
  x: number
  y: number
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

/** How close (in letter-box units, the box is 100 wide) the finger must stay to the line. */
export const TOLERANCE = 12
/** How far ahead along the line a finger may be and still count, so it can't jump across. */
const LOOKAHEAD = 7

/**
 * Moves tracing progress forward. `covered` is how many sample points of the
 * stroke are done; `finger` is where the finger is now. Progress only grows,
 * so lifting the finger never loses work.
 */
export function advance(samples: Point[], covered: number, finger: Point, tolerance = TOLERANCE): number {
  let result = covered
  const last = Math.min(samples.length, covered + LOOKAHEAD)
  for (let i = covered; i < last; i++) {
    if (distance(samples[i], finger) <= tolerance) result = i + 1
  }
  return result
}

/**
 * Fills in the points between two finger positions, so a quick swipe that
 * skips across the screen in one jump is still followed step by step.
 */
export function between(from: Point, to: Point, step = 2): Point[] {
  const length = distance(from, to)
  const count = Math.max(1, Math.ceil(length / step))
  return Array.from({ length: count }, (_, i) => {
    const t = (i + 1) / count
    return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t }
  })
}

/** A stroke counts as finished when almost all of it is covered. */
export function isComplete(samples: Point[], covered: number): boolean {
  return samples.length > 0 && covered >= Math.max(1, samples.length - 2)
}
