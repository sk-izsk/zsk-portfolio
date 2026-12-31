import { writeStorage } from '@utils/storage'
import type { Look } from '@utils/theme'

// index.html reads the same keys before the first paint.
export const VISIT_KEYS: Record<Look, string> = {
  paper: 'portfolio-visited',
  fabric: 'portfolio-visited-fabric',
}

export const rememberVisit = (look: Look) => {
  writeStorage(VISIT_KEYS[look], 'yes')
}

interface ShouldPlayOpeningOptions {
  state: string | undefined
  canAnimate: boolean
  scrollTop: number
}

export const shouldPlayOpening = ({ state, canAnimate, scrollTop }: ShouldPlayOpeningOptions) =>
  state === 'wait' && canAnimate && scrollTop === 0

export const getOpeningState = () => document.documentElement.dataset.opening

export const setOpeningState = (state: string) => {
  document.documentElement.dataset.opening = state
}

export const clearOpeningState = () => {
  delete document.documentElement.dataset.opening
}
