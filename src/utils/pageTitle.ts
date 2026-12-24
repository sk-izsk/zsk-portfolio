export interface TitlePainter {
  // Moves from the word on screen to the next one.
  spell: (text: string) => void
  // The canvas changed size, or the colours did.
  refresh: () => void
  destroy: () => void
}

export interface TitleOptions {
  canvas: HTMLCanvasElement
  isCalm: boolean
}

// Far enough away that nothing on the canvas reacts to it.
const AWAY = -999

export const trackPointer = (canvas: HTMLCanvasElement, onMove: () => void) => {
  const pointer = { x: AWAY, y: AWAY, isOver: false }

  const move = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect()

    Object.assign(pointer, {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      isOver: true,
    })
    onMove()
  }

  const leave = () => {
    Object.assign(pointer, { x: AWAY, y: AWAY, isOver: false })
    onMove()
  }

  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerleave', leave)
  canvas.addEventListener('pointercancel', leave)

  return {
    pointer,
    stop: () => {
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointercancel', leave)
    },
  }
}
