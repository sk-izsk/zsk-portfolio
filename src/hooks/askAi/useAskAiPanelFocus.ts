import { ASK_AI_BUTTON_ID } from '@utils/askAi'
import { useEffect, useRef, type RefObject } from 'react'

export const useAskAiPanelFocus = (
  panelRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  close: () => void,
) => {
  const wasOpen = useRef(isOpen)

  useEffect(() => {
    const panel = panelRef.current

    if (isOpen) {
      wasOpen.current = true
      const field = panel?.querySelector<HTMLTextAreaElement>('textarea')

      if (field && !field.disabled) {
        field.focus({ preventScroll: true })
      } else {
        panel?.focus({ preventScroll: true })
      }
      return
    }

    if (wasOpen.current) {
      wasOpen.current = false
      document.getElementById(ASK_AI_BUTTON_ID)?.focus({ preventScroll: true })
    }
  }, [panelRef, isOpen])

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
