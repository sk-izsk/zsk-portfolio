import { NARROW_QUERY } from '@utils/media'
import { useCallback, useEffect, useRef, type RefObject } from 'react'

export const useTopBarMenuDialog = (
  buttonRef: RefObject<HTMLButtonElement | null>,
  onClosed: () => void,
) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isClosing = useRef(false)

  const close = useCallback(() => {
    if (isClosing.current) {
      return
    }

    isClosing.current = true
    dialogRef.current?.close()
    onClosed()
    buttonRef.current?.focus({ preventScroll: true })
  }, [buttonRef, onClosed])

  useEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()

    return () => {
      dialog?.close()
    }
  }, [])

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
