import { create } from 'zustand'

type AskAiWidgetStore = {
  isOpen: boolean
  // The teaser questions stop once the chat has been opened.
  hasOpened: boolean
  // True while something the visitor needs lies under the button.
  isButtonHidden: boolean
  open: () => void
  close: () => void
  toggle: () => void
  setIsButtonHidden: (isButtonHidden: boolean) => void
}

// The old /ask-ai page leads to /?chat. There is no address yet while the pages are being built.
const isLinkedTo =
  typeof location !== 'undefined' && new URLSearchParams(location.search).has('chat')

export const useAskAiWidgetStore = create<AskAiWidgetStore>((set) => ({
  isOpen: isLinkedTo,
  hasOpened: isLinkedTo,
  isButtonHidden: false,
  open: () => set({ isOpen: true, hasOpened: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen, hasOpened: true })),
  setIsButtonHidden: (isButtonHidden) => set({ isButtonHidden }),
}))
