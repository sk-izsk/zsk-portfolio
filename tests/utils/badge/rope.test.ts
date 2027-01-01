import { createRope } from '@utils/badge/rope'
import { describe, expect, it } from 'vitest'

const SEGMENT = 10
const COUNT = 14
const ROPE_LENGTH = SEGMENT * COUNT
const STEP_MS = 1000 / 60
const ANCHOR_X = 100
const ANCHOR_Y = 0

const createTestRope = () =>
  createRope({
    anchorX: ANCHOR_X,
    anchorY: ANCHOR_Y,
    segment: SEGMENT,
    count: COUNT,
  })

const pointX = (points: Float32Array, index: number) => points[index * 2]
const pointY = (points: Float32Array, index: number) => points[index * 2 + 1]

const distanceFromAnchor = (points: Float32Array, index: number) =>
  Math.hypot(pointX(points, index) - ANCHOR_X, pointY(points, index) - ANCHOR_Y)

const allFinite = (points: Float32Array) => points.every((value) => Number.isFinite(value))

const stepFrames = (rope: ReturnType<typeof createTestRope>, frames: number) => {
  for (let i = 0; i < frames; i += 1) {
    rope.step(STEP_MS)
  }
}

describe('createRope', () => {
  it('ends hanging straight under the anchor', () => {
    const rope = createTestRope()

    stepFrames(rope, 1200)

    for (let i = 0; i <= COUNT; i += 1) {
      expect(pointX(rope.points, i)).toBeCloseTo(ANCHOR_X, 0)
    }

    expect(pointY(rope.points, COUNT)).toBeGreaterThan(ANCHOR_Y + ROPE_LENGTH * 0.8)
    expect(rope.angle).toBeCloseTo(0, 1)
  })

  it('comes to rest and says so', () => {
    const rope = createTestRope()

    let frames = 0

    while (!rope.isAtRest() && frames < 4000) {
      rope.step(STEP_MS)
      frames += 1
    }

    expect(rope.isAtRest()).toBe(true)
    expect(frames).toBeLessThan(4000)
  })

  it('follows the hand when held far away', () => {
    const rope = createTestRope()
    const targetX = ANCHOR_X + ROPE_LENGTH * 1.5
    const targetY = ANCHOR_Y + 200

    rope.hold(targetX, targetY)
    stepFrames(rope, 300)

    expect(pointX(rope.points, COUNT)).toBeCloseTo(targetX, 1)
    expect(pointY(rope.points, COUNT)).toBeCloseTo(targetY, 1)
    expect(rope.isAtRest()).toBe(false)
  })

  it('swings after release and stays close to the anchor', () => {
    const rope = createTestRope()
    const holdX = ANCHOR_X + ROPE_LENGTH * 0.5
    const holdY = ANCHOR_Y + ROPE_LENGTH * 0.4

    rope.hold(holdX, holdY)
    stepFrames(rope, 120)
    rope.release()
    stepFrames(rope, 30)

    const angleAfterRelease = Math.abs(rope.angle)
    expect(angleAfterRelease).toBeGreaterThan(0.01)
    expect(rope.isAtRest()).toBe(false)

    let largestDistance = 0

    for (let i = 0; i < 2000; i += 1) {
      rope.step(STEP_MS)
      expect(allFinite(rope.points)).toBe(true)
      largestDistance = Math.max(
        largestDistance,
        distanceFromAnchor(rope.points, COUNT),
        distanceFromAnchor(rope.points, Math.floor(COUNT / 2)),
      )
    }

    expect(largestDistance).toBeLessThanOrEqual(ROPE_LENGTH * 1.5)
    expect(rope.isAtRest()).toBe(true)
  })

  it('survives a five-second frame', () => {
    const rope = createTestRope()

    stepFrames(rope, 5)
    rope.step(5000)

    expect(allFinite(rope.points)).toBe(true)

    for (let i = 0; i <= COUNT; i += 1) {
      expect(distanceFromAnchor(rope.points, i)).toBeLessThanOrEqual(ROPE_LENGTH * 1.5)
    }

    stepFrames(rope, 3000)

    expect(rope.isAtRest()).toBe(true)
  })
})
