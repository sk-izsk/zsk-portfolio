import { canAnimate } from '@utils/media'
import { useEffect, useLayoutEffect, useRef } from 'react'

/**
 * Shows a dialog as soon as it is rendered. Once `isOpen` turns false, a short
 * closing transition plays and then `onClosed` runs, so the dialog leaves the page.
 */
export const useDraftDialog = (isOpen: boolean, onClosed: () => void) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()

    return () => dialog?.close()
  }, [])

  useEffect(() => {
    if (isOpen) {
      return
    }

    if (!canAnimate()) {
      onClosed()

      return
    }

    // Matches the closing transition in draftDialog.css.
    const timer = setTimeout(onClosed, 160)

    return () => clearTimeout(timer)
  }, [isOpen, onClosed])

  return dialogRef
}
