import { canAnimate } from '@utils/media'
import { type RefObject, useEffect, useState } from 'react'

interface LiftPosition {
  isAtFloor: boolean
  floorId: number | null
}

// A band across the middle of the screen. Each floor has one small marker at its centre.
const LIFT_BAND = '-30% 0px -30% 0px'

// Tells whether the lift stands at a floor and which one, as the floors pass the middle of the screen.
export const useLift = (floorsRef: RefObject<Element | null>) => {
  const [position, setPosition] = useState<LiftPosition>({ isAtFloor: true, floorId: null })

  useEffect(() => {
    const container = floorsRef.current

    if (!container) {
      return
    }

    const markers = Array.from(container.querySelectorAll('[data-floor-marker]'))

    if (markers.length === 0) {
      return
    }

    const animated = canAnimate()
    const inside = new Set<number>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const floorId = Number(entry.target.getAttribute('data-floor-marker'))

          if (entry.isIntersecting) {
            inside.add(floorId)
          } else {
            inside.delete(floorId)
          }
        })

        const floorId = inside.values().next().value ?? null
        // Between two floors the sign keeps the last one.
        setPosition((last) => ({
          isAtFloor: animated ? floorId !== null : true,
          floorId: floorId ?? last.floorId,
        }))
      },
      { rootMargin: LIFT_BAND },
    )

    markers.forEach((marker) => observer.observe(marker))

    return () => observer.disconnect()
  }, [floorsRef])

  return position
}
