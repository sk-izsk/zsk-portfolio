import { canAnimate } from '@utils/media'
import { type RefObject, useLayoutEffect, useRef } from 'react'

const FRONT = { duration: 220, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
const BACK = { duration: 460, easing: 'cubic-bezier(0.5, 0, 0.1, 1)' }

/**
 * The mark on the chosen item slides to the next one: its front edge leaves first and its back
 * edge catches up. The mark is the `::after` of the chosen item.
 */
export const useMarkGlide = (
  listRef: RefObject<HTMLElement | null>,
  chosen: string | undefined,
) => {
  const last = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const from = last.current
    const to =
      listRef.current?.querySelector<HTMLElement>('[aria-current], [aria-pressed="true"]') ?? null
    last.current = to

    // Items that wrapped onto another row have no straight way there.
    if (!from || !to || from === to || from.offsetTop !== to.offsetTop || !canAnimate()) {
      return
    }

    const left = from.offsetLeft - to.offsetLeft
    const right = to.offsetLeft + to.offsetWidth - (from.offsetLeft + from.offsetWidth)
    const pseudoElement = '::after'

    to.animate({ left: [`${left}px`, '0px'] }, { ...(left > 0 ? FRONT : BACK), pseudoElement })
    to.animate({ right: [`${right}px`, '0px'] }, { ...(left > 0 ? BACK : FRONT), pseudoElement })
  }, [listRef, chosen])
}
