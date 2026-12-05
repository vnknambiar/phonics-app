export interface Token {
  before: string
  first: string
  rest: string
  target: boolean
}

/** Letter pairs that make a different sound together, like "th" in "the". */
const DIGRAPHS = ['th', 'sh', 'ch', 'ph', 'wh']

/**
 * Splits a story line into words, marking the ones that start with the
 * letter's sound. Words where the letter makes another sound are left out:
 * "the" and "them" (th), and the little word "a", which says "uh".
 */
export function splitStoryLine(text: string, letter: string): Token[] {
  return text.split(' ').map((raw) => {
    const match = raw.match(/^([^A-Za-z]*)([A-Za-z])(.*)$/)
    if (!match) return { before: raw, first: '', rest: '', target: false }
    const [, before, first, rest] = match
    const word = (first + rest).toLowerCase().replace(/[^a-z]/g, '')
    const makesTheSound =
      first.toLowerCase() === letter && word !== 'a' && !DIGRAPHS.some((pair) => word.startsWith(pair))
    return { before, first, rest, target: makesTheSound }
  })
}
