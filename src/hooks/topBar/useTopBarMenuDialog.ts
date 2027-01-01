import { canAnimate, NARROW_QUERY } from '@utils/media'
import { growCircleFrom } from '@utils/reveal'
import { useEffect, useRef, type RefObject } from 'react'

const OPEN_MS = 460
const CLOSE_MS = 320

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

  const play = (options: KeyframeAnimationOptions) => {
    const button = buttonRef.current?.getBoundingClientRect()

    return button && canAnimate()
      ? dialogRef.current?.animate(growCircleFrom(button), options)
      : undefined
  }

  const close = () => {
    if (isClosing.current) {
      return
    }

    isClosing.current = true
    const finish = () => {
      dialogRef.current?.close()
      onClosedRef.current()
    }
    const animation = play({
      duration: CLOSE_MS,
      easing: 'ease-in',
      direction: 'reverse',
      fill: 'forwards',
    })

    if (animation) {
      animation.onfinish = finish
    } else {
      finish()
    }
  }

  useEffect(() => {
    closeRef.current = close
  })

  useEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()
    const button = buttonRef.current?.getBoundingClientRect()
    const animation =
      button && canAnimate()
        ? dialog?.animate(growCircleFrom(button), {
            duration: OPEN_MS,
            easing: 'cubic-bezier(0.5, 0, 0.2, 1)',
          })
        : undefined

    return () => {
      animation?.cancel()
      dialog?.close()
    }
  }, [buttonRef])

  // The menu only exists where the row of links doesn't fit, so it can't outlive a wider window.
  useEffect(() => {
    const narrow = window.matchMedia(NARROW_QUERY)
    const closeWhenWide = () => {
      if (!narrow.matches) {
        closeRef.current()
      }
    }

    narrow.addEventListener('change', closeWhenWide)

    return () => narrow.removeEventListener('change', closeWhenWide)
  }, [])

  return { dialogRef, close }
}
