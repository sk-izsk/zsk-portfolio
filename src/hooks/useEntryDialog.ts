import { useThemeStore } from '@stores/themeStore'
import type { GeniePoint } from '@utils/genie'
import { playGenie } from '@utils/genieLayer'
import { playInkDots } from '@utils/inkDots'
import { canAnimate } from '@utils/media'
import { useEffectEvent, useLayoutEffect, useRef } from 'react'

/**
 * Shows a dialog as soon as it is rendered. Its panel comes out of a point on the screen, and goes
 * back into it once `isOpen` turns false: printed in dots on Paper, poured like cloth on Fabric.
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

    const playEffect = useThemeStore.getState().look === 'paper' ? playInkDots : playGenie

    return playEffect(panel, getOrigin(), isOpen, finish)
  })

  useLayoutEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()

    return () => dialog?.close()
  }, [])

  useLayoutEffect(() => play(), [isOpen])

  return { dialogRef, panelRef }
}
