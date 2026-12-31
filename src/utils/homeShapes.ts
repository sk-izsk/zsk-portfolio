import { seededRandom } from '@utils/canvas'
import {
  dayLevels,
  FIRST_YEAR,
  getActivity,
  getDate,
  getJobMonth,
  getMonthIndex,
  HOME_JOBS,
  lastDay,
  yearCount,
} from '@utils/homeDays'
import { getPortraitTone, PORTRAIT_CELLS, PORTRAIT_COLUMNS, PORTRAIT_ROWS } from '@utils/portrait'
import type { Look } from '@utils/theme'

// Numbers per mark: x, y, depth, radius and colour.
export const MARK_SIZE = 5

// How far away the eye is. Marks that come closer look bigger.
export const EYE_DISTANCE = 1100

// The point the picture turns around, in canvas pixels.
export const getHomeCenter = (width: number, height: number, isPhone: boolean) => ({
  x: isPhone ? width / 2 : width * 0.71,
  y: height * (isPhone ? 0.3 : 0.5),
})

/** Applies the portrait's depth and eye distance to every mark, as the resting scene draws it. */
export const projectShape = (shape: Float32Array, center: { x: number; y: number }) => {
  const projected = new Float32Array(shape.length)

  for (let at = 0; at < shape.length; at += MARK_SIZE) {
    const depth = shape[at + 2]
    const zoom = EYE_DISTANCE / (EYE_DISTANCE - Math.min(depth, 900))

    projected[at] = center.x + (shape[at] - center.x) * zoom
    projected[at + 1] = center.y + (shape[at + 1] - center.y) * zoom
    projected[at + 2] = depth
    projected[at + 3] = shape[at + 3] * zoom
    projected[at + 4] = shape[at + 4]
  }

  return projected
}

// The order of the colours a mark can have.
export const MARK_INKS = ['ink', 'light', 'hot', 'extra', 'accent'] as const

const INK = 0
const LIGHT = 1
const HOT = 2
const EXTRA = 3
const ACCENT = 4

/** The colour of a day on the calendar. */
export const getDayInk = (level: number, look: Look) => {
  if (getActivity(level) === 'busy') {
    return look === 'fabric' ? HOT : INK
  }

  return level ? LIGHT : INK
}

type Mark = [x: number, y: number, depth: number, radius: number, ink: number]

export interface HomeLabel {
  step: number
  text: string
  x: number
  y: number
  // Which side of the point the text goes to.
  align: 'start' | 'end'
}

export interface HomeLayout {
  shapes: Float32Array[]
  labels: HomeLabel[]
  // The size of one mark's own square, per shape.
  cells: number[]
  // Where the grid of the cloth starts, so stitches land in its holes.
  origin: { x: number; y: number }
}

interface LayoutOptions {
  width: number
  height: number
  look: Look
  isDark: boolean
  isPhone: boolean
  lastWord: string
  jobNames: Record<(typeof HOME_JOBS)[number]['id'], string>
}

// The Ask AI button and its questions, up to two lines long, float over the bottom right corner.
const ASK_AI_HEIGHT = 160

// The portrait ends above the collar here. Below it, the edge of the clothes should stay dark.
const HEAD_CELLS = 2150

const getFaceInk = (tone: number, day: number) => {
  if (tone > 0.74) {
    return INK
  }

  if (tone > 0.52) {
    return EXTRA
  }

  if (tone > 0.31) {
    return HOT
  }

  return tone > 0.17 && day < HEAD_CELLS ? ACCENT : LIGHT
}

// Hair and background are both dark on a dark page or a cloth, so the outline is drawn around it.
const getOutlinedTone = (day: number) => {
  const tone = getPortraitTone(day)

  if (tone === null || day >= HEAD_CELLS) {
    return tone
  }

  const neighbours = [day - 1, day + 1, day - PORTRAIT_COLUMNS, day + PORTRAIT_COLUMNS].map(
    getPortraitTone,
  )

  return neighbours.includes(null)
    ? Math.max(tone, ...neighbours.map((neighbour) => neighbour ?? 0))
    : tone
}

const buildShape = (getMark: (day: number) => Mark) => {
  const shape = new Float32Array(dayLevels.length * MARK_SIZE)

  dayLevels.forEach((_, day) => shape.set(getMark(day), day * MARK_SIZE))

  return shape
}

const traceLastWord = (word: string, look: Look) => {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { willReadFrequently: true })

  canvas.width = 420
  canvas.height = 150

  if (!context) {
    return []
  }

  const isLong = word.length > 3

  if (look === 'fabric' && isLong) {
    // Sewn letters need air between them, or they grow together.
    context.letterSpacing = '13px'
  }

  context.font =
    look === 'fabric'
      ? `400 ${isLong ? 88 : 104}px "Bowlby One", sans-serif`
      : '800 118px "Schibsted Grotesk", sans-serif'
  context.textBaseline = 'middle'
  context.fillText(word, 30, 84)

  const { data } = context.getImageData(0, 0, 420, 150)
  const points: Array<{ x: number; y: number }> = []

  for (let y = 0; y < 150; y += 2) {
    for (let x = 0; x < 420; x += 2) {
      if (data[(y * 420 + x) * 4 + 3] > 128) {
        points.push({ x, y })
      }
    }
  }

  return points
}

/** Places every day four times: as a portrait, a calendar, stacks of months and a last word. */
export const layoutHome = ({
  width,
  height,
  look,
  isDark,
  isPhone,
  lastWord,
  jobNames,
}: LayoutOptions): HomeLayout => {
  const isFabric = look === 'fabric'
  const box = isPhone
    ? { x: 20, y: 16, width: width - 40, height: height * 0.56 }
    : { x: width * 0.46, y: height * 0.05, width: width * 0.5, height: height * 0.9 }
  const labels: HomeLabel[] = []

  const calendarColumns = 53
  const calendarRows = yearCount * 8
  // The newest days are in that corner, so the calendar ends above the button.
  const calendarHeight = isPhone ? box.height : Math.min(box.height, height - box.y - ASK_AI_HEIGHT)
  const calendarCell = Math.min(box.width / calendarColumns, calendarHeight / calendarRows)
  // On the cloth, the portrait and the calendar share one grid.
  const faceCell = isFabric
    ? calendarCell
    : Math.min(box.width / PORTRAIT_COLUMNS, box.height / PORTRAIT_ROWS)
  const faceX = box.x + (box.width - faceCell * PORTRAIT_COLUMNS) / 2
  const faceY = box.y + (box.height - faceCell * PORTRAIT_ROWS) / 2

  const face = buildShape((day) => {
    const x = faceX + ((day % PORTRAIT_COLUMNS) + 0.5) * faceCell
    const y = faceY + (Math.floor(day / PORTRAIT_COLUMNS) + 0.5) * faceCell
    const tone = isFabric || isDark ? getOutlinedTone(day) : getPortraitTone(day)

    if (tone === null) {
      // Days past the bottom of the portrait wait out of sight for the calendar.
      const isHidden = isFabric || day >= PORTRAIT_CELLS
      return [x, y, isFabric ? 0 : -60, isHidden ? 0 : faceCell * 0.07, isDark ? EXTRA : INK]
    }

    if (isFabric) {
      return [x, y, 0, faceCell * 0.38, getFaceInk(tone, day)]
    }

    // A dark page needs light drawn on it, not shade: big pale dots for skin, wine ones for hair.
    if (isDark) {
      const ink = tone > 0.72 ? EXTRA : tone > 0.52 ? INK : tone > 0.3 ? HOT : LIGHT
      return [x, y, 40 + tone * 30, faceCell * (tone > 0.72 ? 0.3 : 0.54 - 0.3 * tone), ink]
    }

    return tone > 0.42
      ? [x, y, tone * 70, faceCell * (0.2 + 0.36 * tone), INK]
      : [x, y, 40 + tone * 40, faceCell * (0.2 + 0.34 * (1 - tone / 0.42)), LIGHT]
  })

  const calendarX = isFabric
    ? faceX - faceCell
    : box.x + (box.width - calendarCell * calendarColumns) / 2
  const calendarTop = box.y + (calendarHeight - calendarCell * calendarRows) / 2
  const calendarY = isFabric
    ? faceY - Math.ceil((faceY - calendarTop) / faceCell) * faceCell
    : calendarTop

  const calendar = buildShape((day) => {
    const date = getDate(day)
    const year = date.getUTCFullYear()
    const newYear = new Date(Date.UTC(year, 0, 1))
    const dayOfYear = Math.round((date.getTime() - newYear.getTime()) / 86_400_000)
    const slot = dayOfYear + newYear.getUTCDay()
    const level = dayLevels[day]
    const activeRadius = isFabric ? 0.38 : 0.3 + 0.05 * level
    const radius = day > lastDay ? 0 : level ? activeRadius : 0.1

    return [
      calendarX + (Math.floor(slot / 7) + 0.5) * calendarCell,
      calendarY + ((year - FIRST_YEAR) * 8 + (slot % 7) + 0.5) * calendarCell,
      level * 8,
      calendarCell * radius,
      getDayInk(level, look),
    ]
  })

  const monthWidth = box.width / (yearCount * 12)
  const monthStep = Math.min(monthWidth * 1.02, (box.height * 0.7) / 31) * 1.7
  // Below the floor are the quiet days and two lines of names.
  const namesHeight = box.height * 0.06 + 40
  const floor = isPhone
    ? box.y + box.height * 0.86
    : Math.min(box.y + box.height * 0.8, height - ASK_AI_HEIGHT - namesHeight)
  const stacks = Array<number>(yearCount * 12).fill(0)
  const jobInks = [ACCENT, HOT, LIGHT, EXTRA]

  const months = buildShape((day) => {
    const month = getMonthIndex(getDate(day))
    const level = dayLevels[day]
    const x = box.x + (month + 0.5) * monthWidth

    if (!level) {
      const y = floor + 6 + seededRandom(day) * box.height * 0.05
      return [x, y, 0, day > lastDay ? 0 : monthWidth * 0.1, INK]
    }

    const y = floor - (stacks[month] + 0.5) * monthStep
    const job = HOME_JOBS.findLastIndex(({ from }) => month >= getJobMonth(from))
    stacks[month] += 1

    return [x, y, 0, monthWidth * 0.46, isFabric ? jobInks[job] : level > 2 ? INK : LIGHT]
  })

  const points = traceLastWord(lastWord, look)
  const xs = points.map((point) => point.x)
  const ys = points.map((point) => point.y)
  const [left, right] = [Math.min(...xs), Math.max(...xs)]
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)]
  const wordScale = Math.min(
    (box.width * 0.9) / (right - left),
    (box.height * 0.7) / (bottom - top),
  )
  const rainbow = [LIGHT, HOT, ACCENT, LIGHT, EXTRA]

  const word = buildShape((day) => {
    const point = points[Math.floor((day * points.length) / dayLevels.length)] ?? { x: 0, y: 0 }
    const x = box.x + box.width / 2 + (point.x - (left + right) / 2) * wordScale
    const y = box.y + box.height / 2 + (point.y - (top + bottom) / 2) * wordScale

    if (isFabric) {
      const column = Math.floor((x - faceX) / faceCell)
      const row = Math.floor((y - faceY) / faceCell)
      const stripe = Math.floor((((row % 20) + 20) % 20) / 4)

      return [
        faceX + (column + 0.5) * faceCell,
        faceY + (row + 0.5) * faceCell,
        0,
        faceCell * 0.38,
        rainbow[stripe],
      ]
    }

    const level = dayLevels[day]
    const radius = wordScale * (points.length > dayLevels.length ? 1 : 0.95)

    return [x, y, seededRandom(day) * 50, radius, level > 2 ? HOT : level ? LIGHT : INK]
  })

  if (!isPhone) {
    for (let year = 0; year < yearCount; year += 1) {
      labels.push({
        step: 1,
        text: String(FIRST_YEAR + year),
        x: calendarX - 12,
        y: calendarY + (year * 8 + 3.5) * calendarCell - 8,
        align: 'end',
      })
    }
  }

  HOME_JOBS.forEach(({ id, from }, index) => {
    const isLast = index === HOME_JOBS.length - 1
    // Every other name goes one line lower where they would touch.
    const isLower = isLast || (isPhone && index % 2 === 1)

    labels.push({
      step: 2,
      text: jobNames[id],
      x: isLast ? box.x + box.width : box.x + getJobMonth(from) * monthWidth,
      y: floor + box.height * 0.06 + (isLower ? 20 : 4),
      align: isLast ? 'end' : 'start',
    })
  })

  return {
    shapes: [face, calendar, months, word],
    labels,
    cells: [faceCell, calendarCell, monthWidth * 1.2, faceCell],
    origin: { x: faceX, y: faceY },
  }
}
