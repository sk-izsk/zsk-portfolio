import { canAnimate } from '@utils/media'
import { useEffect, useLayoutEffect, useRef } from 'react'

const GROW_MS = 460
const GROW_EASING = 'cubic-bezier(.3,1.1,.4,1)'
const LID_OPEN_MS = 760
const LID_OPEN_EASING = 'cubic-bezier(.5,0,.2,1)'
const LID_CLOSE_MS = 260
const SHRINK_MS = 380
const SHRINK_DELAY_MS = 120
const SHRINK_EASING = 'cubic-bezier(.6,0,.2,1)'
const LID_OPEN_ANGLE = -100
const LID_HOLD_OFFSET = 0.25

const play = (element: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
  const animation = element.animate(keyframes, options)
  // Cancelling an animation rejects its finished promise; the close handles its own outcome.
  animation.finished.catch(() => undefined)

  return animation
}

const cancelAnimations = (animations: Animation[]) => {
  for (const animation of animations) {
    animation.cancel()
  }
}

const isOnScreen = (element: Element) => {
  if (!element.isConnected) {
    return false
  }

  const rect = element.getBoundingClientRect()

  return (
    rect.width > 0 &&
    rect.height > 0 &&
    rect.right > 0 &&
    rect.bottom > 0 &&
    rect.left < window.innerWidth &&
    rect.top < window.innerHeight
  )
}

const getGrowTransform = (source: Element, dialog: HTMLElement) => {
  const from = source.getBoundingClientRect()
  const to = dialog.getBoundingClientRect()

  if (to.width === 0 || to.height === 0) {
    return null
  }

  const x = from.left + from.width / 2 - (to.left + to.width / 2)
  const y = from.top + from.height / 2 - (to.top + to.height / 2)
  const scaleX = from.width / to.width
  const scaleY = from.height / to.height

  return `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`
}

// Opens and closes a dialog as a window growing out of the locker that opened it.
export const useGrowFrom = (isOpen: boolean, onClosed: () => void) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lidRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const sourceRef = useRef<Element | null>(null)
  const wasShownRef = useRef(false)
  const closedRef = useRef(false)
  const onClosedRef = useRef(onClosed)

  useEffect(() => {
    onClosedRef.current = onClosed
  })

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const lid = lidRef.current

    if (!dialog) {
      return
    }

    if (isOpen) {
      closedRef.current = false
      wasShownRef.current = true

      if (!dialog.open) {
        const active = document.activeElement

        openerRef.current = active instanceof HTMLElement ? active : null
        const source = active?.closest('li, a') ?? null

        sourceRef.current = source && isOnScreen(source) ? source : null
        dialog.showModal()
      }

      const source = sourceRef.current

      if (!canAnimate() || !source || !lid) {
        return
      }

      const transform = getGrowTransform(source, dialog)

      if (!transform) {
        return
      }

      lid.dataset.active = ''

      const animations = [
        play(dialog, [{ transform }, { transform: 'none' }], {
          duration: GROW_MS,
          easing: GROW_EASING,
        }),
        play(
          lid,
          [
            { transform: 'none' },
            { transform: 'none', offset: LID_HOLD_OFFSET },
            { transform: `rotateY(${LID_OPEN_ANGLE}deg)` },
          ],
          { duration: LID_OPEN_MS, easing: LID_OPEN_EASING, fill: 'both' },
        ),
      ]

      return () => {
        cancelAnimations(animations)
        lid.removeAttribute('data-active')
      }
    }

    if (!dialog.open || !wasShownRef.current || closedRef.current) {
      return
    }

    closedRef.current = true

    const opener = openerRef.current
    const finish = () => {
      if (dialog.open) {
        dialog.close()
      }

      if (opener?.isConnected) {
        opener.focus({ preventScroll: true })
      }

      openerRef.current = null
      sourceRef.current = null
      wasShownRef.current = false
      lid?.removeAttribute('data-active')
      onClosedRef.current()
    }

    const source = sourceRef.current
    const transform = source && canAnimate() && lid ? getGrowTransform(source, dialog) : null

    if (!transform || !lid) {
      finish()
      return
    }

    lid.dataset.active = ''
    let cancelled = false
    const closeAnimations = [
      play(lid, [{ transform: `rotateY(${LID_OPEN_ANGLE}deg)` }, { transform: 'none' }], {
        duration: LID_CLOSE_MS,
        fill: 'both',
      }),
    ]
    const shrink = play(dialog, [{ transform: 'none' }, { transform }], {
      duration: SHRINK_MS,
      delay: SHRINK_DELAY_MS,
      easing: SHRINK_EASING,
      fill: 'both',
    })

    closeAnimations.push(shrink)
    shrink.finished.then(
      () => {
        if (!cancelled) {
          finish()
        }
      },
      () => undefined,
    )

    return () => {
      cancelled = true
      cancelAnimations(closeAnimations)
      lid.removeAttribute('data-active')
    }
  }, [isOpen])

  return { dialogRef, lidRef }
}
