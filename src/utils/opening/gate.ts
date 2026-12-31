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
