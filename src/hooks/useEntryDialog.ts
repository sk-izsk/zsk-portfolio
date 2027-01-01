import { useCallback, useEffect, useRef } from 'react'

/**
 * Manages a native modal dialog drawer: opens on mount, closes cleanly with focus restoration,
 * and invokes `onClosed` once dismissed.
 */
export const useEntryDialog = (isOpen: boolean, onClose: () => void, onClosed: () => void) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const hasClosed = useRef(false)

  const finishClose = useCallback(() => {
    if (hasClosed.current) {
      return
    }
    hasClosed.current = true
    dialogRef.current?.close()
    onClosed()
    triggerRef.current?.focus({ preventScroll: true })
  }, [onClosed])

  useEffect(() => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const dialog = dialogRef.current
    dialog?.showModal()

    return () => {
      dialog?.close()
    }
  }, [])

  useEffect(() => {
    if (!isOpen) {
      finishClose()
    }
  }, [isOpen, finishClose])

  return { dialogRef, requestClose: onClose }
}
