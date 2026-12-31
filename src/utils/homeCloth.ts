import { clamp, getPixelRatio } from '@utils/canvas'

// Small stitches need thicker thread, or the picture fades on a phone.
export const getThreadWidth = (cell: number) => cell * (cell < 8 ? 0.56 : 0.36)

export const isQuietStitch = (radius: number, threadWidth: number) => radius < threadWidth * 0.6

export const QUIET_INKS = {
  dark: 'rgba(255, 243, 214, 0.4)',
  light: 'rgba(6, 20, 45, 0.5)',
} as const

export const darken = (hex: string) =>
  `#${[1, 3, 5]
    .map((start) => Math.round(parseInt(hex.slice(start, start + 2), 16) * 0.86))
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`

interface ClothOptions {
  context: CanvasRenderingContext2D
  width: number
  height: number
  cell: number
  origin: { x: number; y: number }
  inks: string[]
  isDark: boolean
  isPhone: boolean
  isCalm: boolean
}

// How far out a push reaches, in cells.
const PUSH_REACH = 5

/**
 * The page as one woven cloth. Its height is kept on a coarse grid: folds drift through it, and
 * the pointer pushes waves into it. Stitches slide along with the slope under them.
 */
export const createHomeCloth = ({
  context,
  width,
  height,
  cell,
  origin,
  inks,
  isDark,
  isPhone,
  isCalm,
}: ClothOptions) => {
  const left = (origin.x % cell) - cell
  const top = (origin.y % cell) - cell
  const columns = Math.ceil(width / cell) + 3
  const rows = Math.ceil(height / cell) + 3
  const size = columns * rows
  const waves = new Float32Array(size)
  const speeds = new Float32Array(size)
  const heights = new Float32Array(size)
  const slidesX = new Float32Array(size)
  const slidesY = new Float32Array(size)

  const shade = document.createElement('canvas')
  shade.width = columns
  shade.height = rows
  const shadeContext = shade.getContext('2d')
  const shadePixels = shadeContext?.createImageData(columns, rows)

  // Drawing thousands of threads per frame is slow, so a stitch at rest is a copy of one picture.
  const ratio = getPixelRatio()
  const stampSize = Math.ceil(cell * 1.5 * ratio)
  const stamps = inks.map((ink) => {
    const stamp = document.createElement('canvas')
    const pen = stamp.getContext('2d')
    const arm = cell * 0.365 * ratio
    const middle = stampSize / 2

    stamp.width = stampSize
    stamp.height = stampSize

    if (!pen) {
      return stamp
    }

    const thread = (slope: number, colour: string, offset = 0) => {
      pen.strokeStyle = colour
      pen.beginPath()
      pen.moveTo(middle - arm + offset, middle - arm * slope + offset)
      pen.lineTo(middle + arm + offset, middle + arm * slope + offset)
      pen.stroke()
    }

    pen.lineCap = 'round'
    pen.lineWidth = getThreadWidth(cell) * ratio
    thread(1, 'rgba(6, 20, 45, 0.22)', 1.6 * ratio)
    thread(-1, 'rgba(6, 20, 45, 0.22)', 1.6 * ratio)
    thread(1, darken(ink))
    thread(-1, ink)

    return stamp
  })

  const createWeave = () => {
    const tile = document.createElement('canvas')
    const pen = tile.getContext('2d')
    const tileSize = Math.max(1, Math.round(cell * ratio))
    const hole = Math.max(1.2, cell * 0.17) * ratio

    tile.width = tileSize
    tile.height = tileSize

    if (pen) {
      pen.fillStyle = isDark ? 'rgba(255, 255, 255, 0.13)' : 'rgba(6, 20, 45, 0.2)'
      pen.fillRect(0, 0, hole, hole)
    }

    const pattern = context.createPattern(tile, 'repeat')
    pattern?.setTransform(new DOMMatrix().translate(left, top).scale(cell / tileSize))

    return pattern
  }

  const weave = createWeave()

  const spreadWaves = () => {
    for (let row = 1; row < rows - 1; row += 1) {
      for (let column = 1; column < columns - 1; column += 1) {
        const spot = row * columns + column
        const pull =
          waves[spot - 1] +
          waves[spot + 1] +
          waves[spot - columns] +
          waves[spot + columns] -
          4 * waves[spot]

        speeds[spot] = (speeds[spot] + pull * 0.16 - waves[spot] * 0.004) * 0.965
      }
    }

    for (let spot = 0; spot < size; spot += 1) {
      waves[spot] += speeds[spot]
    }
  }

  const fold = (seconds: number) => {
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const x = column * cell
        const y = row * cell
        const phase =
          (x * 0.9 + y * 0.5) * 0.0135 +
          0.9 * Math.sin(y * 0.0045 - x * 0.0016 + seconds * 0.13) -
          seconds * 0.3
        const strength = 0.5 + 0.5 * Math.sin(x * 0.0031 - y * 0.0052 + 1.2 + seconds * 0.11)
        const spot = row * columns + column

        heights[spot] =
          waves[spot] +
          26 * strength * Math.sin(phase + 0.75 * Math.sin(phase)) +
          7 * (1 - strength) * Math.sin(phase * 2.3 + y * 0.006)
      }
    }
  }

  // Dark cloth shines in the colour of its main thread, bright cloth in white.
  const [litRed, litGreen, litBlue] = [1, 3, 5].map((start) =>
    parseInt((isDark ? inks[0] : '#ffffff').slice(start, start + 2), 16),
  )

  // Light comes from the top left. It is kept off the text, which has to stay easy to read.
  const light = () => {
    if (!shadeContext || !shadePixels) {
      return
    }

    const { data } = shadePixels

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const spot = row * columns + column
        const slopeX =
          (heights[spot + (column < columns - 1 ? 1 : 0)] - heights[spot - (column ? 1 : 0)]) /
          (2 * cell)
        const slopeY =
          (heights[spot + (row < rows - 1 ? columns : 0)] - heights[spot - (row ? columns : 0)]) /
          (2 * cell)
        const brightness = -(slopeX * 0.8 + slopeY * 0.6)
        const isLit = brightness > 0
        const clearOfText = isPhone
          ? clamp((height * 0.62 - row * cell) / (height * 0.12))
          : clamp((column * cell - width * 0.33) / (width * 0.12))
        const fade = Math.min(1, (row * cell) / 90) * (0.55 + 0.45 * clearOfText)
        const pixel = spot * 4

        slidesX[spot] = slopeX * 9
        slidesY[spot] = slopeY * 9
        data[pixel] = isLit ? litRed : 0
        data[pixel + 1] = isLit ? litGreen : 0
        data[pixel + 2] = isLit ? litBlue : 0
        data[pixel + 3] =
          Math.min(isLit ? 95 : 62, Math.abs(brightness) * (isLit ? 210 : 130)) * fade
      }
    }

    shadeContext.putImageData(shadePixels, 0, 0)
  }

  const drawShade = () =>
    context.drawImage(shade, left - cell / 2, top - cell / 2, columns * cell, rows * cell)

  return {
    move: (now: number, steps: number) => {
      if (!isCalm) {
        for (let step = 0; step < steps * 2; step += 1) {
          spreadWaves()
        }
      }

      fold(isCalm ? 0 : now * 0.001)
      light()
    },
    drawGround: () => {
      if (weave) {
        context.fillStyle = weave
        context.fillRect(0, 0, width, height)
      }

      context.imageSmoothingQuality = 'medium'
      drawShade()
    },
    drawShade,
    // Which part of the grid a point lies on.
    getSpot: (x: number, y: number) =>
      clamp(Math.round((y - top) / cell), 0, rows - 1) * columns +
      clamp(Math.round((x - left) / cell), 0, columns - 1),
    slidesX,
    slidesY,
    stampStitch: (ink: number, x: number, y: number, radius: number) => {
      const drawnSize = radius * 3.95
      context.drawImage(stamps[ink], x - drawnSize / 2, y - drawnSize / 2, drawnSize, drawnSize)
    },
    push: (x: number, y: number, force: number) => {
      const middleColumn = Math.round((x - left) / cell)
      const middleRow = Math.round((y - top) / cell)

      for (let down = -PUSH_REACH; down <= PUSH_REACH; down += 1) {
        for (let across = -PUSH_REACH; across <= PUSH_REACH; across += 1) {
          const column = middleColumn + across
          const row = middleRow + down

          if (column > 0 && row > 0 && column < columns - 1 && row < rows - 1) {
            speeds[row * columns + column] -= force * Math.exp(-(across * across + down * down) / 7)
          }
        }
      }
    },
  }
}
