import { useEffect, useRef, type RefObject } from 'react'

export const useAskAiPanelFocus = (
  panelRef: RefObject<HTMLElement | null>,
  triggerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  close: () => void,
) => {
  const wasOpen = useRef(isOpen)

  useEffect(() => {
    const panel = panelRef.current

    if (isOpen) {
      wasOpen.current = true
      panel?.focus({ preventScroll: true })
      return
    }

    if (wasOpen.current) {
      wasOpen.current = false
      triggerRef.current?.focus({ preventScroll: true })
    }
  }, [panelRef, triggerRef, isOpen])

  // Listens on the window because focus leaves the panel when a clicked suggestion disappears.
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
      }
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen, close])
}
