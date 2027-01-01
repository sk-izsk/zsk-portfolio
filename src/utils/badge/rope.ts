const FIXED_STEP_MS = 1000 / 60
const FIXED_STEP_SECONDS = 1 / 60
const MAX_STEPS_PER_FRAME = 3
const GRAVITY = 0.62
const LAST_GRAVITY = 0.95
const DAMPING = 0.982
const LAST_DAMPING = 0.988
const CORRECTION_ROUNDS = 14
const CORRECTION_FACTOR = 0.5
const HAND_FOLLOW = 0.45
const MAX_ANGLE = 0.9
const ANGLE_SMOOTHING = 0.22
const REST_MOVE_PER_SEGMENT = 0.35
const REST_ANGLE = 0.002
const REST_STEPS = 30

const clampAngle = (angle: number) => Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle))

interface RopeOptions {
  anchorX: number
  anchorY: number
  segment: number
  count: number
}

export const createRope = ({ anchorX, anchorY, segment, count }: RopeOptions) => {
  const points = new Float32Array((count + 1) * 2)
  const previous = new Float32Array((count + 1) * 2)
  const lastIndex = count * 2
  const qIndex = Math.max(0, (count - 3) * 2)

  let currentAnchorX = anchorX
  let currentAnchorY = anchorY
  let currentSegment = segment
  let angle = 0
  let stillSteps = 0
  let accumulator = 0
  let isHeld = false
  let heldX = 0
  let heldY = 0

  for (let i = 0; i <= count; i += 1) {
    const index = i * 2
    const x = anchorX + i * 9
    const y = anchorY - i * 4

    points[index] = x
    points[index + 1] = y
    previous[index] = x + 5
    previous[index + 1] = y
  }

  const simulate = () => {
    let moved = 0

    for (let i = 1; i <= count; i += 1) {
      const isLast = i === count

      if (isHeld && isLast) {
        continue
      }

      const index = i * 2
      const x = points[index]
      const y = points[index + 1]
      const vx = (x - previous[index]) * (isLast ? LAST_DAMPING : DAMPING)
      const vy = (y - previous[index + 1]) * (isLast ? LAST_DAMPING : DAMPING)

      previous[index] = x
      previous[index + 1] = y
      points[index] = x + vx
      points[index + 1] = y + vy + (isLast ? LAST_GRAVITY : GRAVITY)
      moved += Math.abs(vx) + Math.abs(vy)
    }

    if (isHeld) {
      const x = points[lastIndex]
      const y = points[lastIndex + 1]

      previous[lastIndex] = x
      previous[lastIndex + 1] = y
      points[lastIndex] = x + (heldX - x) * HAND_FOLLOW
      points[lastIndex + 1] = y + (heldY - y) * HAND_FOLLOW
    }

    const stretchLength = isHeld
      ? Math.max(currentSegment, Math.hypot(heldX - currentAnchorX, heldY - currentAnchorY) / count)
      : currentSegment

    for (let round = 0; round < CORRECTION_ROUNDS; round += 1) {
      for (let i = 0; i < count; i += 1) {
        const aIndex = i * 2
        const bIndex = aIndex + 2
        let ax = points[aIndex]
        let ay = points[aIndex + 1]
        let bx = points[bIndex]
        let by = points[bIndex + 1]
        const dx = bx - ax
        const dy = by - ay
        const length = Math.hypot(dx, dy) || 1
        const factor =
          ((length - stretchLength) / length) *
          (isHeld && length < stretchLength ? 0 : CORRECTION_FACTOR)

        if (i > 0) {
          ax += dx * factor
          ay += dy * factor
          points[aIndex] = ax
          points[aIndex + 1] = ay
        }

        if (!(isHeld && i + 1 === count)) {
          const weight = i ? 1 : 2

          bx -= dx * factor * weight
          by -= dy * factor * weight
          points[bIndex] = bx
          points[bIndex + 1] = by
        }
      }
    }

    points[0] = currentAnchorX
    points[1] = currentAnchorY

    const target = clampAngle(
      -Math.atan2(
        points[lastIndex] - points[qIndex],
        Math.max(30, points[lastIndex + 1] - points[qIndex + 1]),
      ),
    )

    angle += (target - angle) * ANGLE_SMOOTHING

    const isCalm =
      moved < REST_MOVE_PER_SEGMENT * count && !isHeld && Math.abs(target - angle) < REST_ANGLE

    stillSteps = isCalm ? stillSteps + 1 : 0
  }

  const step = (elapsedMs = FIXED_STEP_MS) => {
    accumulator += Math.max(0, elapsedMs) / 1000

    let steps = 0

    while (accumulator >= FIXED_STEP_SECONDS && steps < MAX_STEPS_PER_FRAME) {
      simulate()
      accumulator -= FIXED_STEP_SECONDS
      steps += 1
    }

    if (steps === MAX_STEPS_PER_FRAME) {
      accumulator = 0
    }
  }

  const hold = (x: number, y: number) => {
    isHeld = true
    heldX = x
    heldY = y
    stillSteps = 0
  }

  const release = () => {
    isHeld = false
    stillSteps = 0
  }

  const moveAnchor = (nextAnchorX: number, nextAnchorY: number, nextSegment?: number) => {
    const dx = nextAnchorX - currentAnchorX
    const dy = nextAnchorY - currentAnchorY

    currentAnchorX = nextAnchorX
    currentAnchorY = nextAnchorY

    if (nextSegment !== undefined) {
      currentSegment = nextSegment
    }

    for (let i = 0; i <= count; i += 1) {
      const index = i * 2

      points[index] += dx
      points[index + 1] += dy
      previous[index] += dx
      previous[index + 1] += dy
    }

    points[0] = currentAnchorX
    points[1] = currentAnchorY
    previous[0] = currentAnchorX
    previous[1] = currentAnchorY
    stillSteps = 0
  }

  const isAtRest = () => !isHeld && stillSteps >= REST_STEPS

  return {
    points,
    get angle() {
      return angle
    },
    step,
    hold,
    release,
    moveAnchor,
    isAtRest,
  }
}
