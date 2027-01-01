import { canAnimate } from '@utils/media'
import { useLayoutEffect, useRef } from 'react'

const MOVE_MS = 520
const STAGGER_MS = 18
const MOVE_EASING = 'cubic-bezier(.3,1.25,.5,1)'

// Slides the lockers that stay and turns the new ones in when the filter changes.
export const useLockerMoves = (signature: string) => {
  const wallRef = useRef<HTMLUListElement>(null)
  const previousRef = useRef<Map<string, DOMRect> | null>(null)
  const animationsRef = useRef<Animation[]>([])

  useLayoutEffect(() => {
    for (const animation of animationsRef.current) {
      animation.cancel()
    }
    animationsRef.current = []

    const wall = wallRef.current

    if (!wall) {
      previousRef.current = new Map()
      return
    }

    const lockers = Array.from(wall.querySelectorAll<HTMLElement>('[data-locker-id]'))
    // Read every rectangle before writing any animation, so the browser lays out once.
    const measured = lockers.map((element) => ({
      element,
      id: element.dataset.lockerId ?? '',
      rect: element.getBoundingClientRect(),
    }))
    const previous = previousRef.current
    const next = new Map(measured.map(({ id, rect }) => [id, rect]))
    previousRef.current = next

    if (!previous || !canAnimate()) {
      return
    }

    const animations: Animation[] = []

    measured.forEach(({ element, id, rect }, index) => {
      const before = previous.get(id)

      if (!before) {
        animations.push(
          element.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'none' }], {
            duration: MOVE_MS,
            delay: index * STAGGER_MS,
            easing: MOVE_EASING,
            fill: 'backwards',
          }),
        )
        return
      }

      const x = before.left - rect.left
      const y = before.top - rect.top

      if (x === 0 && y === 0) {
        return
      }

      animations.push(
        element.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], {
          duration: MOVE_MS,
          easing: MOVE_EASING,
          fill: 'backwards',
        }),
      )
    })

    animationsRef.current = animations
  }, [signature])

  useLayoutEffect(
    () => () => {
      for (const animation of animationsRef.current) {
        animation.cancel()
      }
      animationsRef.current = []
    },
    [],
  )

  return wallRef
}
