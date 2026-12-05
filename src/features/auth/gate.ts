/**
 * Remembers, for a few minutes, that a grown-up passed the parental gate,
 * so they aren't asked again on every adult screen. Kept in memory only:
 * reloading the app closes the gate.
 */
const OPEN_FOR_MS = 10 * 60 * 1000
let openUntil = 0

export function openGate(): void {
  openUntil = Date.now() + OPEN_FOR_MS
}

export function closeGate(): void {
  openUntil = 0
}

export function isGateOpen(): boolean {
  return Date.now() < openUntil
}

/** A sum that grown-ups find easy and children aged 3 to 7 can't do yet. */
export function newGateQuestion(random: () => number = Math.random): { a: number; b: number } {
  const pick = () => 3 + Math.floor(random() * 7) // 3 to 9
  return { a: pick(), b: pick() }
}
