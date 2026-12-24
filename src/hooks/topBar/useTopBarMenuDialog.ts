import { useThemeStore } from '@stores/themeStore'
import { canAnimate, NARROW_QUERY } from '@utils/media'
import { growCircleFrom } from '@utils/reveal'
import type { Look } from '@utils/theme'
import { useCallback, useEffect, useRef, type RefObject } from 'react'

const OPEN_MS = 460
const CLOSE_MS = 320

const getKeyframes = (look: Look, button: DOMRect): Keyframe[] => {
  if (look === 'fabric') {
    return [
      { transform: 'translateY(-104%) skewY(-2deg)', easing: 'cubic-bezier(0.3, 0, 0.2, 1)' },
      { transform: 'translateY(0) skewY(1.2deg)', offset: 0.72 },
      { transform: 'none' },
    ]
  }

  return growCircleFrom(button)
}

export const useTopBarMenuDialog = (
  buttonRef: RefObject<HTMLButtonElement | null>,
  onClosed: () => void,
) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isClosing = useRef(false)

  // The look can change while the menu is open, so it is read when the animation starts.
  const play = useCallback(
    (options: KeyframeAnimationOptions) => {
      const button = buttonRef.current?.getBoundingClientRect()

      return button && canAnimate()
        ? dialogRef.current?.animate(getKeyframes(useThemeStore.getState().look, button), options)
        : undefined
    },
    [buttonRef],
  )

  const close = useCallback(() => {
    if (isClosing.current) {
      return
    }

    isClosing.current = true
    const finish = () => {
      dialogRef.current?.close()
      onClosed()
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
  }, [onClosed, play])

  useEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()
    const animation = play({ duration: OPEN_MS, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' })

    return () => {
      animation?.cancel()
      dialog?.close()
    }
  }, [play])

  // The menu only exists where the row of links doesn't fit, so it can't outlive a wider window.
  useEffect(() => {
    const narrow = window.matchMedia(NARROW_QUERY)
    const closeWhenWide = () => {
      if (!narrow.matches) {
        close()
      }
    }

    narrow.addEventListener('change', closeWhenWide)

    return () => narrow.removeEventListener('change', closeWhenWide)
  }, [close])

  return { dialogRef, close }
}
