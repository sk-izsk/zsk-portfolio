import { span } from '@utils/canvas'

export const FABRIC_OPENING_SECONDS = 4.2

export const STEP_SECONDS = 1 / 60

// The moments the six rings of dye land.
export const RING_STARTS = Array.from({ length: 6 }, (_, ring) => 0.35 + (ring * 0.85) / 6)

/** Splits frames of any length into even steps, so the cloth moves the same on every screen. */
export const createStepper = () => {
  let rest = 0

  return (delta: number) => {
    // The small extra keeps rounding from holding back a step that is due.
    const steps = Math.floor((rest + delta) / STEP_SECONDS + 1e-6)

    rest += delta - steps * STEP_SECONDS

    return steps
  }
}

/** Maps real elapsed seconds onto the Fabric opening's marks. */
export const getFabricMoment = (elapsedSeconds: number) => ({
  drop: span(elapsedSeconds, 0, 0.35),
  rings: span(elapsedSeconds, 0.35, 1.2),
  swirl: span(elapsedSeconds, 0.8, 2.3),
  gather: span(elapsedSeconds, 2.2, 3.8),
  reveal: span(elapsedSeconds, 3.8, 4.2),
  isDone: elapsedSeconds >= FABRIC_OPENING_SECONDS,
})
