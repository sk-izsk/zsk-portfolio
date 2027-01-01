import type { GeniePoint } from '@utils/genie'
import { playInkDots } from '@utils/inkDots'
import { canAnimate } from '@utils/media'
import { useEffectEvent, useLayoutEffect, useRef } from 'react'

/**
 * Shows a dialog as soon as it is rendered, with a short ink dot transition.
 */
export const useEntryDialog = (
  isOpen: boolean,
  getOrigin: () => GeniePoint,
  onClosed: () => void,
) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const play = useEffectEvent(() => {
    const panel = panelRef.current

    const finish = () => {
      if (!isOpen) {
        // It would show once more before React takes it off the page.
        panel?.style.setProperty('opacity', '0')
        onClosed()
      }
    }

    if (!panel || !canAnimate()) {
      finish()
      return
    }

    return playInkDots(panel, getOrigin(), isOpen, finish)
  })

  useLayoutEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()

    return () => dialog?.close()
  }, [])

  useLayoutEffect(() => play(), [isOpen])

  return { dialogRef, panelRef }
}
