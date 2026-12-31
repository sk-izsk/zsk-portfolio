import { seededRandom } from '@utils/canvas'

export interface OpeningNameStyle {
  size: number
  weight: string
  family: string
  tracking: number
}

export interface OpeningNameHeadline {
  x: number
  y: number
  style: OpeningNameStyle
}

export interface OpeningNameTrace {
  big: { size: number; x: number; y: number }
  word: Array<{ x: number; y: number; r: number }>
}

const fontOf = (style: OpeningNameStyle, size: number) =>
  `${style.weight} ${size}px ${style.family}`

const trackingAt = (style: OpeningNameStyle, size: number) => style.tracking * (size / style.size)

// The width up to and including the letter, less the letter itself, keeps the kerning between them.
const getLetterOffset = (context: CanvasRenderingContext2D, text: string, index: number) =>
  context.measureText(text.slice(0, index + 1)).width - context.measureText(text[index]).width

const measureOpeningName = (
  context: CanvasRenderingContext2D,
  text: string,
  style: OpeningNameStyle,
  size: number,
) => {
  context.font = fontOf(style, size)

  return context.measureText(text).width + (text.length - 1) * trackingAt(style, size)
}

/** Draws a word letter by letter, so kerning and tracking match the headline everywhere. */
export const drawOpeningName = (
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  style: OpeningNameStyle,
  size: number,
) => {
  context.font = fontOf(style, size)
  context.textBaseline = 'alphabetic'

  const tracking = trackingAt(style, size)

  for (let index = 0; index < text.length; index += 1) {
    context.fillText(text[index], x + getLetterOffset(context, text, index) + index * tracking, y)
  }
}

export const getHeadlineName = (
  title: HTMLElement | null,
  name: string,
): OpeningNameHeadline | null => {
  if (!title) {
    return null
  }

  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT)
  const node = walker.nextNode()

  if (!node || !node.textContent || !node.textContent.startsWith(name)) {
    return null
  }

  const range = document.createRange()

  range.setStart(node, 0)
  range.setEnd(node, name.length)

  const rect = range.getBoundingClientRect()

  if (rect.width <= 0 || rect.height <= 0) {
    return null
  }

  const computed = getComputedStyle(title)
  const size = Number.parseFloat(computed.fontSize)

  if (!Number.isFinite(size) || !computed.fontFamily) {
    return null
  }

  const style: OpeningNameStyle = {
    size,
    weight: computed.fontWeight || '800',
    family: computed.fontFamily,
    tracking: Number.parseFloat(computed.letterSpacing) || 0,
  }
  const context = document.createElement('canvas').getContext('2d')

  if (!context) {
    return null
  }

  context.font = fontOf(style, size)
  const metrics = context.measureText(name)
  const ascent = metrics.fontBoundingBoxAscent ?? size * 0.8
  const descent = metrics.fontBoundingBoxDescent ?? size * 0.2

  return {
    x: rect.left,
    y: rect.top + (rect.height + ascent - descent) / 2,
    style,
  }
}

export const traceOpeningName = ({
  name,
  style,
  width,
  height,
  isPhone,
  count,
}: {
  name: string
  style: OpeningNameStyle
  width: number
  height: number
  isPhone: boolean
  count: number
}): OpeningNameTrace | null => {
  const traceWidth = Math.max(1, Math.round(width))
  const traceHeight = Math.max(1, Math.round(height))
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { willReadFrequently: true })

  if (!context) {
    return null
  }

  canvas.width = traceWidth
  canvas.height = traceHeight

  const widthAt100 = measureOpeningName(context, name, style, 100)

  if (!widthAt100) {
    return null
  }

  const targetWidth = traceWidth * (isPhone ? 0.9 : 0.8)
  const size = Math.min((100 * targetWidth) / widthAt100, traceHeight * 0.8)
  const nameWidth = measureOpeningName(context, name, style, size)
  const big = {
    size,
    x: (traceWidth - nameWidth) / 2,
    y: traceHeight / 2 + size * 0.36,
  }

  context.fillStyle = '#000'
  drawOpeningName(context, name, big.x, big.y, style, size)

  const { data } = context.getImageData(0, 0, traceWidth, traceHeight)
  let area = 0

  for (let index = 3; index < data.length; index += 4) {
    if (data[index] > 128) {
      area += 1
    }
  }

  if (!area) {
    return null
  }

  let gap = Math.sqrt(area / count)
  let points: Array<[number, number]> = []

  for (let pass = 0; pass < 12; pass += 1) {
    points = []

    for (let y = 0, row = 0; y < traceHeight; y += gap, row += 1) {
      for (let x = ((row % 2) * gap) / 2; x < traceWidth; x += gap) {
        const index = (Math.floor(y) * traceWidth + Math.floor(x)) * 4 + 3

        if (data[index] > 128) {
          points.push([x, y])
        }
      }
    }

    if (points.length <= count) {
      break
    }

    gap *= 1.01
  }

  if (!points.length) {
    return null
  }

  for (let index = points.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(seededRandom(index + 1) * (index + 1))
    ;[points[index], points[swap]] = [points[swap], points[index]]
  }

  const word = Array.from({ length: count }, (_, day) => {
    const point = points[day % points.length] ?? [traceWidth / 2, traceHeight / 2]

    return { x: point[0], y: point[1], r: gap * 0.5 }
  })

  return { big, word }
}
