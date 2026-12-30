import { canAnimate } from '@utils/media'
import { getPull } from '@utils/magnet'
import { useEffect } from 'react'

const STIFFNESS = 0.14
const DAMPING = 0.74
// The text leans this much further than its button.
const LABEL_LEAN = 0.45
// Buttons in a row hardly have room to move, so there the text does most of it.
const LABEL_LEAN_IN_ROW = 1.2
const STILL = 0.05

/**
 * Buttons with `data-magnet` lean towards a mouse that comes near and spring back when it leaves.
 * A finger can't come near, so on a touch screen a button leans while it is pressed.
 * `data-magnet="row"` is gentler, for buttons that stand close together. Inside a button,
 * `data-magnet-label` leans a little more. One listener serves the whole page.
 */
export const useMagneticButtons = () => {
  useEffect(() => {
    const leans = new Map<HTMLElement, { x: number; y: number; speedX: number; speedY: number }>()
    let pointer: { x: number; y: number } | null = null
    // The button under a finger. Its neighbours stay still.
    let pressed: Element | null = null
    let frame = 0
    let lastDraw = 0

    const draw = (now: number) => {
      frame = 0

      // A 120 Hz screen would play the spring twice as fast.
      if (now - lastDraw < 12) {
        wake()
        return
      }

      lastDraw = now
      const buttons = [...document.querySelectorAll<HTMLElement>('[data-magnet]')]
      // Under an open window, nothing reacts to the mouse.
      const windows = document.querySelectorAll('dialog[open]')
      const top = windows[windows.length - 1]
      let isMoving = false

      for (const button of leans.keys()) {
        if (!button.isConnected || !('magnet' in button.dataset)) {
          button.style.translate = ''
          leans.delete(button)
        }
      }

      // Every box is read before anything is written, so the page is laid out only once.
      const pulls = buttons.map((button) => {
        const lean = leans.get(button) ?? { x: 0, y: 0, speedX: 0, speedY: 0 }
        const { left, top: boxTop, width, height } = button.getBoundingClientRect()
        const canLean =
          !button.matches(':disabled') &&
          (!pressed || pressed === button) &&
          (!top || top.contains(button))
        const pull =
          pointer && canLean
            ? getPull(
                { left: left - lean.x, top: boxTop - lean.y, width, height },
                pointer.x,
                pointer.y,
                button.dataset.magnet === 'row',
              )
            : { x: 0, y: 0 }

        return { button, lean, pull }
      })

      for (const { button, lean, pull } of pulls) {
        lean.speedX = (lean.speedX + (pull.x - lean.x) * STIFFNESS) * DAMPING
        lean.speedY = (lean.speedY + (pull.y - lean.y) * STIFFNESS) * DAMPING
        const isStill =
          Math.hypot(lean.speedX, lean.speedY, pull.x - lean.x, pull.y - lean.y) < STILL
        const isHome = isStill && !pull.x && !pull.y

        if (isHome && !leans.has(button)) {
          continue
        }

        lean.x += lean.speedX
        lean.y += lean.speedY
        button.style.translate = isHome ? '' : `${lean.x}px ${lean.y}px`

        const labelLean = button.dataset.magnet === 'row' ? LABEL_LEAN_IN_ROW : LABEL_LEAN

        for (const label of button.querySelectorAll<HTMLElement>('[data-magnet-label]')) {
          label.style.translate = isHome ? '' : `${lean.x * labelLean}px ${lean.y * labelLean}px`
        }

        if (isHome) {
          leans.delete(button)
        } else {
          leans.set(button, lean)
          isMoving ||= !isStill
        }
      }

      if (isMoving) {
        wake()
      }
    }

    const wake = () => {
      frame ||= requestAnimationFrame(draw)
    }
    const follow = ({ pointerType, clientX, clientY }: PointerEvent) => {
      if ((pointerType === 'mouse' || pressed) && canAnimate()) {
        pointer = { x: clientX, y: clientY }
        wake()
      }
    }
    const press = (event: PointerEvent) => {
      pressed =
        event.pointerType !== 'mouse' && event.target instanceof Element
          ? event.target.closest('[data-magnet]')
          : null
      follow(event)
    }
    const lift = ({ pointerType }: PointerEvent) => {
      if (pointerType !== 'mouse') {
        letGo()
      }
    }
    const letGo = () => {
      pointer = null
      pressed = null
      wake()
    }

    window.addEventListener('pointermove', follow, { passive: true })
    window.addEventListener('pointerdown', press, { passive: true })
    window.addEventListener('pointerup', lift)
    // The browser sends this as soon as the finger starts to scroll.
    window.addEventListener('pointercancel', lift)
    // Scrolling moves the buttons under a mouse that stands still.
    window.addEventListener('scroll', wake, { passive: true })
    document.documentElement.addEventListener('pointerleave', letGo)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', lift)
      window.removeEventListener('pointercancel', lift)
      window.removeEventListener('scroll', wake)
      document.documentElement.removeEventListener('pointerleave', letGo)
    }
  }, [])
}
