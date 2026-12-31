import { getOpeningState, setOpeningState } from '@utils/openingGate'
import { playOpening } from '@utils/openingPlayer'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const makeOpening = () => {
  const layer = document.createElement('div')
  const canvas = document.createElement('canvas')
  const context = {} as CanvasRenderingContext2D
  vi.spyOn(canvas, 'getContext').mockReturnValue(context)
  layer.append(canvas)
  document.body.append(layer)
  const signals = new Set<AbortSignal>()
  const capture = (target: EventTarget) => {
    const original = target.addEventListener.bind(target)
    vi.spyOn(target, 'addEventListener').mockImplementation((type, listener, options) => {
      const signal = (options as AddEventListenerOptions | undefined)?.signal
      if (signal) {
        signals.add(signal)
      }
      original(type, listener, options)
    })
  }
  capture(window)
  capture(layer)
  return { layer, canvas, signals }
}

const cleanupDom = () => {
  document.body.replaceChildren()
  delete document.documentElement.dataset.opening
}

beforeEach(() => {
  cleanupDom()
})

afterEach(() => {
  cleanupDom()
  vi.restoreAllMocks()
})

describe('playOpening', () => {
  it('finishes once on each skip event and removes its listeners', () => {
    const events = ['click', 'keydown', 'wheel', 'scroll', 'layer-click'] as const

    for (const event of events) {
      const { layer, canvas, signals } = makeOpening()
      const onFinished = vi.fn()
      const draw = vi.fn(() => false)
      const opening = playOpening({
        layer,
        canvas,
        sizeSource: canvas,
        measure: () => undefined,
        draw,
        onFinished,
      })

      expect(getOpeningState()).toBe('play')
      expect(signals.size).toBeGreaterThan(0)

      if (event === 'layer-click') {
        layer.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      } else if (event === 'click') {
        window.dispatchEvent(new MouseEvent('click'))
      } else if (event === 'keydown') {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }))
      } else {
        window.dispatchEvent(new Event(event))
      }

      expect(onFinished).toHaveBeenCalledTimes(1)
      expect(getOpeningState()).toBeUndefined()
      for (const signal of signals) {
        expect(signal.aborted).toBe(true)
      }
      const calls = draw.mock.calls.length
      window.dispatchEvent(new MouseEvent('click'))
      expect(onFinished).toHaveBeenCalledTimes(1)
      expect(draw).toHaveBeenCalledTimes(calls)
      opening.destroy()
      expect(onFinished).toHaveBeenCalledTimes(1)
      cleanupDom()
      vi.restoreAllMocks()
    }
  })

  it('does not call onFinished on destroy', () => {
    const { layer, canvas, signals } = makeOpening()
    const onFinished = vi.fn()
    const opening = playOpening({
      layer,
      canvas,
      sizeSource: canvas,
      measure: () => undefined,
      draw: () => false,
      onFinished,
    })
    const listed = [...signals]

    opening.destroy()

    expect(onFinished).not.toHaveBeenCalled()
    expect(getOpeningState()).toBeUndefined()
    for (const signal of listed) {
      expect(signal.aborted).toBe(true)
    }
    opening.destroy()
    expect(onFinished).not.toHaveBeenCalled()
  })

  it('clears the state when measure fails', () => {
    const { layer, canvas } = makeOpening()
    const onFinished = vi.fn()
    setOpeningState('wait')

    playOpening({
      layer,
      canvas,
      sizeSource: canvas,
      measure: () => {
        throw new Error('measure failed')
      },
      draw: () => false,
      onFinished,
    })

    expect(onFinished).toHaveBeenCalledTimes(1)
    expect(getOpeningState()).toBeUndefined()
  })

  it('clears the state when draw fails', () => {
    const { layer, canvas } = makeOpening()
    const onFinished = vi.fn()
    setOpeningState('wait')

    playOpening({
      layer,
      canvas,
      sizeSource: canvas,
      measure: () => undefined,
      draw: () => {
        throw new Error('draw failed')
      },
      onFinished,
    })

    expect(onFinished).toHaveBeenCalledTimes(1)
    expect(getOpeningState()).toBeUndefined()
  })
})
