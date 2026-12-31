import { writeStorage } from '@utils/storage'
import type { Look } from '@utils/theme'

// index.html reads the same key before the first paint.
export const VISIT_KEY = 'portfolio-visited'

export const rememberVisit = () => {
  writeStorage(VISIT_KEY, 'yes')
}

interface ShouldPlayOpeningOptions {
  state: string | undefined
  look: Look
  canAnimate: boolean
  scrollTop: number
}

export const shouldPlayOpening = ({
  state,
  look,
  canAnimate,
  scrollTop,
}: ShouldPlayOpeningOptions) =>
  state === 'wait' && look === 'paper' && canAnimate && scrollTop === 0

export const getOpeningState = () => document.documentElement.dataset.opening

export const setOpeningState = (state: string) => {
  document.documentElement.dataset.opening = state
}

export const clearOpeningState = () => {
  delete document.documentElement.dataset.opening
}
