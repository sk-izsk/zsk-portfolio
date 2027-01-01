import { canAnimate, NARROW_QUERY } from '@utils/media'
import { useEffect, useRef, type RefObject } from 'react'

const SWING_MS = 600
const STAGGER_MS = 60
const SWING_EASING = 'cubic-bezier(.3,1.35,.5,1)'

export const useTopBarMenuDialog = (
  buttonRef: RefObject<HTMLButtonElement | null>,
  onClosed: () => void,
) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isClosing = useRef(false)
  const onClosedRef = useRef(onClosed)
  const closeRef = useRef<() => void>(() => undefined)

  useEffect(() => {
    onClosedRef.current = onClosed
  })

  const close = () => {
    if (isClosing.current) {
      return
    }

    isClosing.current = true
    dialogRef.current?.close()
    buttonRef.current?.focus()
    onClosedRef.current()
  }

  useEffect(() => {
    closeRef.current = close
  })

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    dialog.showModal()
    dialog.querySelector<HTMLElement>('button, a[href]')?.focus()

    const animations: Animation[] = []
    if (canAnimate()) {
      const leaves = dialog.querySelectorAll<HTMLElement>('[data-door-leaf]')

      leaves.forEach((leaf, index) => {
        animations.push(
          leaf.animate([{ transform: 'rotateY(74deg)' }, { transform: 'rotateY(0deg)' }], {
            duration: SWING_MS,
            delay: index * STAGGER_MS,
            easing: SWING_EASING,
            fill: 'backwards',
          }),
        )
      })
    }

    return () => {
      animations.forEach((animation) => animation.cancel())
      dialog.close()
    }
  }, [])

  // The menu only exists where the row of links doesn't fit, so it can't outlive a wider window.
  useEffect(() => {
    const phone = window.matchMedia(NARROW_QUERY)
    const closeWhenWide = () => {
      if (!phone.matches) {
        closeRef.current()
      }
    }

    phone.addEventListener('change', closeWhenWide)

    return () => phone.removeEventListener('change', closeWhenWide)
  }, [])

  return { dialogRef, close }
}
