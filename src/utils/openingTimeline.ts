import { clamp, easeInOut } from '@utils/canvas'

export const OPENING_SECONDS = 4

const SAMPLE_SECONDS = 5.6

const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from))
const out = (progress: number) => 1 - (1 - progress) ** 3

/** Maps real elapsed seconds onto the sample's time marks, tightened to four seconds. */
export const getOpeningMoment = (elapsedSeconds: number) => {
  const t = (elapsedSeconds * SAMPLE_SECONDS) / OPENING_SECONDS

  return {
    t,
    load: easeInOut(span(t, 0, 1.15)),
    squeeze: easeInOut(span(t, 1.15, 1.4)),
    flood: out(span(t, 1.38, 1.85)),
    grow: out(span(t, 1.45, 2.15)),
    spell: span(t, 2.55, 3.4),
    print: span(t, 3.55, 4.25),
    solid: span(t, 3.7, 4.2),
    fly: span(t, 4.3, 5.3),
    shrink: easeInOut(span(t, 4.3, 5.1)),
    reveal: span(t, 5.05, 5.55),
    isDone: t >= SAMPLE_SECONDS,
  }
}
