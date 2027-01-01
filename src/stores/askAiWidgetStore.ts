import { create } from 'zustand'

type AskAiWidgetStore = {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
}

// The old /ask-ai page leads to /?chat. There is no address yet while the pages are being built.
const isLinkedTo =
  typeof location !== 'undefined' && new URLSearchParams(location.search).has('chat')

export const useAskAiWidgetStore = create<AskAiWidgetStore>((set) => ({
  isOpen: isLinkedTo,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}))
