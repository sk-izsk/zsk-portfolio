export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const span = (time: number, from: number, to: number) => clamp((time - from) / (to - from))

export const easeOut = (progress: number) => 1 - (1 - progress) ** 3

export const smoothstep = (progress: number) => progress * progress * (3 - 2 * progress)

export const easeInOut = (progress: number) =>
  progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2

// The same number for the same seed, so a drawing doesn't reshuffle itself on every frame.
export const seededRandom = (seed: number) => {
  const wave = Math.sin(seed * 127.1) * 43758.5453

  return wave - Math.floor(wave)
}

export const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, 2)

// Sharp on dense screens, while everything that draws keeps counting in CSS pixels.
export const fitCanvas = (canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) => {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const ratio = getPixelRatio()

  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  context.setTransform(ratio, 0, 0, ratio, 0, 0)

  return { width, height }
}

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
