export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const smoothstep = (progress: number) => progress * progress * (3 - 2 * progress)

/**
 * Calls `draw` before each paint while the element is on screen. `draw` returns false when
 * nothing moves any more, and the loop then sleeps until `wake`.
 */
export const createFrameLoop = (element: Element, draw: (now: number) => boolean) => {
  let frameId = 0
  let isVisible = false

  const step = (now: number) => {
    frameId = 0

    if (draw(now)) {
      wake()
    }
  }

  const wake = () => {
    if (isVisible && !frameId) {
      frameId = requestAnimationFrame(step)
    }
  }

  const observer = new IntersectionObserver((entries) => {
    isVisible = entries.at(-1)?.isIntersecting ?? false
    wake()
  })

  observer.observe(element)

  return {
    wake,
    stop: () => {
      observer.disconnect()
      cancelAnimationFrame(frameId)
      isVisible = false
    },
  }
}
