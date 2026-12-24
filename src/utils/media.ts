export const PHONE_QUERY = '(max-width: 767px)'
export const NARROW_QUERY = '(max-width: 900px)'
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
export const MOTION_QUERY = '(prefers-reduced-motion: no-preference)'

export const canAnimate = () => window.matchMedia(MOTION_QUERY).matches

export const isPhone = () => window.matchMedia(PHONE_QUERY).matches
