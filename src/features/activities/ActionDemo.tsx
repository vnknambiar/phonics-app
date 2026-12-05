import type { ComponentType } from 'react'
import { AppleBite } from './actions/AppleBite'
import { DrippingTap } from './actions/DrippingTap'
import { HummingNose } from './actions/HummingNose'
import { ItchyArm } from './actions/ItchyArm'
import { Popcorn } from './actions/Popcorn'
import { SnakeSlide } from './actions/SnakeSlide'

/**
 * A looping picture of each letter's hand action, for the child to copy.
 * Actions are original to this app (see the Level 1 design).
 */
const ACTIONS: Record<string, ComponentType> = {
  s: SnakeSlide,
  a: AppleBite,
  t: DrippingTap,
  p: Popcorn,
  i: ItchyArm,
  n: HummingNose,
}

export function ActionDemo({ letter }: { letter: string }) {
  const Action = ACTIONS[letter]
  return Action ? <Action /> : null
}
