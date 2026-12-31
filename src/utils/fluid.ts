import { clamp } from '@utils/canvas'

const MAX_STEP = 0.034
const PRESSURE_ROUNDS = 18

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

/** The small fluid that marbles the dye of the Fabric opening. */
export const createFluid = (width: number, height: number, isPhone: boolean) => {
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
  // Where the dye in each cell came from.
  let mapX = new Float32Array(size)
  let mapY = new Float32Array(size)
  let nextX = new Float32Array(size)
  let nextY = new Float32Array(size)

  for (let index = 0; index < size; index += 1) {
    mapX[index] = nextX[index] = ((index % columns) - 0.5) * cell
    mapY[index] = nextY[index] = (Math.floor(index / columns) - 0.5) * cell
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

  const flow = (dt: number, drag: number) => {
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

    move(mapX, nextX, 1)
    move(mapY, nextY, 1)
    ;[mapX, nextX] = [nextX, mapX]
    ;[mapY, nextY] = [nextY, mapY]
  }

  const read = (x: number, y: number) => {
    const column = x / cell + 0.5
    const row = y / cell + 0.5

    return {
      x: readField(u, columns, rows, column, row),
      y: readField(v, columns, rows, column, row),
    }
  }

  const dye = {
    getDistance: (x: number, y: number) => {
      const column = x / cell + 0.5
      const row = y / cell + 0.5

      return Math.hypot(
        readField(mapX, columns, rows, column, row) - width / 2,
        readField(mapY, columns, rows, column, row) - height / 2,
      )
    },
    carry: (xs: Float32Array, ys: Float32Array, dt: number) => {
      const step = Math.min(MAX_STEP, Math.max(0, dt)) * cell

      for (let index = 0; index < xs.length; index += 1) {
        const speed = read(xs[index], ys[index])

        xs[index] = clamp(xs[index] + speed.x * step, 4, width - 4)
        ys[index] = clamp(ys[index] + speed.y * step, 4, height - 4)
      }
    },
  }

  return { cell, push, flow, read, dye }
}
