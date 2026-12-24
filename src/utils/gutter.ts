import { clamp } from '@utils/canvas'

// The space between the page and the edge of the screen, once for styles and once for canvases.
export const GUTTER = 'clamp(20px, 5vw, 80px)'

export const getGutter = () => clamp(window.innerWidth * 0.05, 20, 80)
