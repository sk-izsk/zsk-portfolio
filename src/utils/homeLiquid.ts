import { clamp } from '@utils/canvas'
import { createFluid } from '@utils/fluid'

const PUSH = 0.22
const MOST_PUSH = 14
const PUSH_SECONDS = 0.5
// Offsets smaller than this can't be seen.
const STILL = 0.15

/** Makes the marks of the resting Paper portrait drift like liquid, and brings them back. */
export const createHomeLiquid = (
  width: number,
  height: number,
  isPhone: boolean,
  count: number,
) => {
  const fluid = createFluid(width, height, isPhone)
  const offsetX = new Float32Array(count)
  const offsetY = new Float32Array(count)
  let isActive = false
  let energy = 0
  let farthest = 0

  const clear = () => {
    fluid.clear()
    offsetX.fill(0)
    offsetY.fill(0)
    isActive = false
    energy = 0
  }

  return {
    offsetX,
    offsetY,
    push: (x: number, y: number, byX: number, byY: number) => {
      fluid.push(
        x,
        y,
        clamp(byX * PUSH, -MOST_PUSH, MOST_PUSH),
        clamp(byY * PUSH, -MOST_PUSH, MOST_PUSH),
        isPhone ? 1.6 : 2.2,
      )
      energy = PUSH_SECONDS
      isActive = true
    },
    // Moves the liquid on. Returns whether the marks have to follow it.
    flow: (seconds: number, isPortrait: boolean) => {
      if (isActive && !isPortrait) {
        clear()
      }

      if (isActive) {
        fluid.flow(seconds)
        farthest = 0
      }

      return isActive
    },
    carry: (mark: number, x: number, y: number, seconds: number) => {
      const speed = fluid.read(x + offsetX[mark], y + offsetY[mark])
      const decay = Math.exp(-3.2 * seconds)

      offsetX[mark] = offsetX[mark] * decay + speed.x * fluid.cell * seconds
      offsetY[mark] = offsetY[mark] * decay + speed.y * fluid.cell * seconds
      farthest = Math.max(farthest, Math.abs(offsetX[mark]) + Math.abs(offsetY[mark]))
    },
    // Returns whether another frame is needed. The last one draws every mark back in its place.
    settle: (seconds: number) => {
      if (!isActive) {
        return false
      }

      energy = Math.max(0, energy - seconds)

      if (energy === 0 && farthest <= STILL) {
        clear()
      }

      return true
    },
  }
}
