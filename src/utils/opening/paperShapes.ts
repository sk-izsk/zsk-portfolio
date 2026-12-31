import { seededRandom } from '@utils/canvas'
import { dayLevels } from '@utils/homeDays'
import { MARK_INKS } from '@utils/homeShapes'
import type { Theme } from '@utils/theme'

const TAU = Math.PI * 2

export const ORBIT: ReadonlyArray<readonly [number, number, number]> = dayLevels.map((_, day) => {
  const u = seededRandom(day + 11) ** 1.25

  return [
    u,
    ((day % 3) * TAU) / 3 +
      u * 4.6 +
      (seededRandom(day + 4) + seededRandom(day + 6) - 1) * (1.5 + (day % 4 === 0 ? 2 : 0)),
    0.95 / (0.32 + u),
  ]
})

export const spiral = (day: number, time: number, grow: number, width: number, height: number) => {
  const [u, start, pace] = ORBIT[day]
  const reach = Math.max(width, height * 1.1) * 0.56
  const radius = u * reach * grow
  const angle = start + time * pace
  const x = Math.cos(angle) * radius
  const y = Math.sin(angle) * radius * 0.46
  const near = Math.sin(angle) * u

  return {
    x: width / 2 + x * 0.95 + y * 0.3,
    y: height / 2 + y * 0.95 + x * 0.27,
    s: 1 + near * 0.55,
  }
}

export interface OpeningColours {
  ground: string
  text: string
  ring: string
  night: string
  busy: string
  active: string
  quiet: string
  // The printed colours of the portrait, in MARK_INKS order.
  printed: readonly string[]
}

export const getOpeningColours = (theme: Theme): OpeningColours => {
  const { inks } = theme

  return {
    ground: theme.color.ground,
    text: theme.color.ink,
    ring: inks.hot,
    night: theme.isDark ? theme.color.tint : theme.color.deep,
    busy: theme.kind[theme.isDark ? 2 : 4].background,
    active: inks.light,
    quiet: theme.isDark ? theme.color.deep : inks.light,
    printed: MARK_INKS.map((ink) => inks[ink]),
  }
}
