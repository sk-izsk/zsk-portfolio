import type { RefObject } from 'react'

export const useAskAiButtonMotion = (
  _panelRef: RefObject<HTMLElement | null>,
  _triggerRef: RefObject<HTMLButtonElement | null>,
  isOpen: boolean,
) => ({
  isCloseShape: isOpen,
  playPop: () => undefined,
})
