import { useSyncExternalStore } from 'react'

const QUERY = '(orientation: landscape)'

function subscribe(onChange: () => void) {
  if (!window.matchMedia) return () => {}
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

const isLandscape = () => Boolean(window.matchMedia?.(QUERY).matches)

/** True when the screen is wider than it is tall (a phone turned sideways, a laptop). */
export function useLandscape(): boolean {
  return useSyncExternalStore(subscribe, isLandscape, () => false)
}
