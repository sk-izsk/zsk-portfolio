const TAU = Math.PI * 2

export type DotBatch = Record<string, number[]>

/**
 * Draws stamped dots in batches. Every colour is drawn in one pass with ready-made stamps, so
 * thousands of dots stay quick to paint.
 */
export const createDotPen = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  ratio: number,
) => {
  const stamps = new Map<string, HTMLCanvasElement>()

  const stampFor = (colour: string, size: number) => {
    const key = `${colour}:${size}`
    const existing = stamps.get(key)

    if (existing) {
      return existing
    }

    const canvas = document.createElement('canvas')
    const pen = canvas.getContext('2d')

    canvas.width = size
    canvas.height = size

    if (pen) {
      pen.fillStyle = colour
      pen.beginPath()
      pen.arc(size / 2, size / 2, size / 2 - 0.5, 0, TAU)
      pen.fill()
    }

    stamps.set(key, canvas)

    return canvas
  }

  const drawDots = (colour: string, values: number[]) => {
    context.fillStyle = colour

    for (let index = 0; index < values.length; index += 3) {
      const x = values[index]
      const y = values[index + 1]
      const radius = values[index + 2]

      if (radius < 0.6) {
        context.fillRect(x - radius * 0.9, y - radius * 0.9, radius * 1.8, radius * 1.8)
        continue
      }

      const stampWidth = radius * 2 * ratio
      const size =
        stampWidth <= 8
          ? 8
          : stampWidth <= 16
            ? 16
            : stampWidth <= 32
              ? 32
              : stampWidth <= 64
                ? 64
                : 128
      const edge = (radius * size) / (size - 1)

      context.drawImage(stampFor(colour, size), x - edge, y - edge, edge * 2, edge * 2)
    }
  }

  const dot = (batch: DotBatch, colour: string, x: number, y: number, radius: number) => {
    if (radius >= 0.15 && x > -radius && y > -radius && x < width + radius && y < height + radius) {
      const values = batch[colour] ?? []

      values.push(x, y, radius)
      batch[colour] = values
    }
  }

  const flush = (batch: DotBatch, order: readonly string[] = []) => {
    const seen = new Set<string>()

    for (const colour of [...order, ...Object.keys(batch)]) {
      if (seen.has(colour)) {
        continue
      }

      seen.add(colour)
      const values = batch[colour]

      if (values) {
        drawDots(colour, values)
        delete batch[colour]
      }
    }
  }

  return { dot, flush }
}
