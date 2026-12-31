import { clamp } from '@utils/canvas'

const MAX_STEP = 0.034
const PRESSURE_ROUNDS = 18
const DEFAULT_DRAG = 1.4

export interface FluidDye {
  getDistance(x: number, y: number): number
  carry(xs: Float32Array, ys: Float32Array, dt: number): void
}

const readField = (field: Float32Array, columns: number, rows: number, x: number, y: number) => {
  const px = clamp(x, 0.5, columns - 1.5)
  const py = clamp(y, 0.5, rows - 1.5)
  const column = Math.floor(px)
  const row = Math.floor(py)
  const across = px - column
  const down = py - row
  const index = row * columns + column

  return (
    (field[index] * (1 - across) + field[index + 1] * across) * (1 - down) +
    (field[index + columns] * (1 - across) + field[index + columns + 1] * across) * down
  )
}

/** The small fluid that lets the resting Paper portrait ripple under the pointer. */
export const createFluid = (width: number, height: number, isPhone: boolean, tracksDye = false) => {
  const columns = isPhone ? 48 : 84
  const cell = Math.max(1, width) / (columns - 2)
  const rows = Math.ceil(Math.max(0, height) / cell) + 2
  const size = columns * rows
  let u = new Float32Array(size)
  let v = new Float32Array(size)
  let u2 = new Float32Array(size)
  let v2 = new Float32Array(size)
  const pressure = new Float32Array(size)
  const divergence = new Float32Array(size)
  let mapX: Float32Array | null = null
  let mapY: Float32Array | null = null
  let tmpX: Float32Array | null = null
  let tmpY: Float32Array | null = null

  if (tracksDye) {
    mapX = new Float32Array(size)
    mapY = new Float32Array(size)
    tmpX = new Float32Array(size)
    tmpY = new Float32Array(size)
    for (let index = 0; index < size; index += 1) {
      const column = index % columns
      const row = Math.floor(index / columns)
      mapX[index] = tmpX[index] = (column - 0.5) * cell
      mapY[index] = tmpY[index] = (row - 0.5) * cell
    }
  }

  const push = (x: number, y: number, speedX: number, speedY: number, radius: number) => {
    const cx = x / cell + 0.5
    const cy = y / cell + 0.5
    const reach = radius * 2.5
    const fromRow = Math.max(1, Math.floor(cy - reach))
    const toRow = Math.min(rows - 1, cy + reach)
    const fromColumn = Math.max(1, Math.floor(cx - reach))
    const toColumn = Math.min(columns - 1, cx + reach)

    for (let row = fromRow; row < toRow; row += 1) {
      for (let column = fromColumn; column < toColumn; column += 1) {
        const falloff = Math.exp(-((column - cx) ** 2 + (row - cy) ** 2) / (radius * radius))
        const index = row * columns + column

        u[index] += speedX * falloff
        v[index] += speedY * falloff
      }
    }
  }

  const flow = (dt: number, drag = DEFAULT_DRAG) => {
    const step = Math.min(MAX_STEP, Math.max(0, dt))

    const move = (from: Float32Array, to: Float32Array, keep: number) => {
      for (let row = 1; row < rows - 1; row += 1) {
        for (let column = 1; column < columns - 1; column += 1) {
          const index = row * columns + column

          to[index] =
            readField(from, columns, rows, column - u[index] * step, row - v[index] * step) * keep
        }
      }
    }

    const keep = Math.exp(-drag * step)

    move(u, u2, keep)
    move(v, v2, keep)
    ;[u, u2] = [u2, u]
    ;[v, v2] = [v2, v]

    for (let row = 1; row < rows - 1; row += 1) {
      for (let column = 1; column < columns - 1; column += 1) {
        const index = row * columns + column

        divergence[index] =
          (u[index + 1] - u[index - 1] + v[index + columns] - v[index - columns]) / 2
        pressure[index] = 0
      }
    }

    for (let round = 0; round < PRESSURE_ROUNDS; round += 1) {
      for (let row = 1; row < rows - 1; row += 1) {
        for (let column = 1; column < columns - 1; column += 1) {
          const index = row * columns + column

          pressure[index] =
            (pressure[index - 1] +
              pressure[index + 1] +
              pressure[index - columns] +
              pressure[index + columns] -
              divergence[index]) /
            4
        }
      }
    }

    for (let row = 1; row < rows - 1; row += 1) {
      for (let column = 1; column < columns - 1; column += 1) {
        const index = row * columns + column

        u[index] -= (pressure[index + 1] - pressure[index - 1]) / 2
        v[index] -= (pressure[index + columns] - pressure[index - columns]) / 2
      }
    }

    if (mapX && mapY && tmpX && tmpY) {
      for (let row = 1; row < rows - 1; row += 1) {
        for (let column = 1; column < columns - 1; column += 1) {
          const index = row * columns + column

          tmpX[index] = readField(
            mapX,
            columns,
            rows,
            column - u[index] * step,
            row - v[index] * step,
          )
          tmpY[index] = readField(
            mapY,
            columns,
            rows,
            column - u[index] * step,
            row - v[index] * step,
          )
        }
      }

      const nextX = mapX
      mapX = tmpX
      tmpX = nextX
      const nextY = mapY
      mapY = tmpY
      tmpY = nextY
    }
  }

  const clear = () => {
    u.fill(0)
    v.fill(0)
    u2.fill(0)
    v2.fill(0)
    pressure.fill(0)
    divergence.fill(0)
  }

  const read = (x: number, y: number) => {
    const column = x / cell + 0.5
    const row = y / cell + 0.5

    return {
      x: readField(u, columns, rows, column, row),
      y: readField(v, columns, rows, column, row),
    }
  }

  const dye: FluidDye | null = tracksDye
    ? {
        getDistance: (x, y) => {
          if (!mapX || !mapY) {
            return 0
          }

          const column = x / cell + 0.5
          const row = y / cell + 0.5

          return Math.hypot(
            readField(mapX, columns, rows, column, row) - width / 2,
            readField(mapY, columns, rows, column, row) - height / 2,
          )
        },
        carry: (xs, ys, dt) => {
          const step = Math.min(MAX_STEP, Math.max(0, dt))
          for (let index = 0; index < xs.length; index += 1) {
            const x = xs[index]
            const y = ys[index]
            const column = x / cell + 0.5
            const row = y / cell + 0.5
            xs[index] = clamp(
              x + readField(u, columns, rows, column, row) * cell * step,
              4,
              width - 4,
            )
            ys[index] = clamp(
              y + readField(v, columns, rows, column, row) * cell * step,
              4,
              height - 4,
            )
          }
        },
      }
    : null

  return { cell, push, flow, clear, read, dye }
}
