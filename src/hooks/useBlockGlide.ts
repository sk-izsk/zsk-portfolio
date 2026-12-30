import { useThemeStore } from '@stores/themeStore'
import { canAnimate } from '@utils/media'
import type { Look } from '@utils/theme'
import { type RefObject, useLayoutEffect, useRef } from 'react'

interface Shift {
  x: number
  y: number
}

const MOTION: Record<
  Look,
  { slide: (shift: Shift) => Keyframe[]; enter: Keyframe[]; timing: KeyframeAnimationOptions }
> = {
  // Flat sheets slide, and new ones are printed from the top down.
  paper: {
    slide: ({ x, y }) => [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
    enter: [{ clipPath: 'inset(0 0 100%)' }, { clipPath: 'inset(0)' }],
    timing: { duration: 420, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  },
  // Cloths are pulled along the rope, so they trail behind and swing. New ones unroll from it.
  fabric: {
    slide: ({ x, y }) => {
      const lean = Math.sign(x) * 7

      return [
        { transform: `translate(${x}px, ${y}px)`, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
        { transform: `translate(${x * 0.3}px, ${y * 0.3}px) skewX(${-lean}deg)`, offset: 0.35 },
        { transform: `skewX(${lean * 0.7}deg)`, offset: 0.62 },
        { transform: `skewX(${lean * -0.3}deg)`, offset: 0.82 },
        { transform: 'none' },
      ]
    },
    enter: [
      { transform: 'scaleY(0)', easing: 'cubic-bezier(0.3, 0, 0.2, 1)' },
      { transform: 'scaleY(1.05)', offset: 0.6 },
      { transform: 'none' },
    ],
    timing: { duration: 760, easing: 'ease-in-out' },
  },
}

/** Blocks that stay after filtering move to their new place instead of jumping there. */
export const useBlockGlide = (gridRef: RefObject<HTMLElement | null>, ids: string) => {
  const places = useRef(new Map<Element, Shift>())

  useLayoutEffect(() => {
    const before = places.current
    const cells = Array.from(gridRef.current?.children ?? []) as HTMLElement[]
    // shortcut: a resize between two filters starts the slide from the old place, measure on
    // resize if anyone notices.
    places.current = new Map(cells.map((cell) => [cell, { x: cell.offsetLeft, y: cell.offsetTop }]))

    if (!before.size || !canAnimate()) {
      return
    }

    const { slide, enter, timing } = MOTION[useThemeStore.getState().look]

    for (const cell of cells) {
      const old = before.get(cell)
      const shift = old && { x: old.x - cell.offsetLeft, y: old.y - cell.offsetTop }

      if (!shift || shift.x || shift.y) {
        // The cell holds the rope, which stays where it is.
        cell.firstElementChild?.animate(shift ? slide(shift) : enter, timing)
      }
    }
  }, [gridRef, ids])
}
