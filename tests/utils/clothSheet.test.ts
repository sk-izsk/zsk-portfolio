import { COLUMNS, createSheet, getLineY, ROWS, shiftSheet, stepSheet } from '@utils/clothSheet'
import { describe, expect, it } from 'vitest'

const createFlatSheet = () => createSheet(new Float32Array(COLUMNS * ROWS * 3), 0)
const farHand = { x: 1000, y: 0, speedX: 0, speedY: 0 }

describe('clothSheet', () => {
  it('stays on its pegs and never breaks, even with a hand pulling hard', () => {
    const sheet = createFlatSheet()

    for (let step = 0; step < 300; step += 1) {
      stepSheet(sheet, 0, { x: 0, y: 0, speedX: 3, speedY: -3 }, step / 60, 0, 0.0026)
    }

    expect(sheet.points.every(Number.isFinite)).toBe(true)
    expect(sheet.points[1]).toBeCloseTo(getLineY(sheet.points[0]) - 0.15, 3)
    expect(Math.min(...sheet.points.filter((_, index) => index % 3 === 2))).toBeGreaterThan(-8.3)
  })

  it('carries a sheet along without giving it speed', () => {
    const sheet = createFlatSheet()
    stepSheet(sheet, 0, farHand, 0, 0, 0)
    const speed = sheet.points[300] - sheet.before[300]
    shiftSheet(sheet, 5)

    expect(sheet.points[300] - sheet.before[300]).toBeCloseTo(speed, 4)
  })
})
