import { create } from 'zustand'

export type WalkRoom = 'home' | 'projects' | 'about' | 'blog' | 'contact'

export interface Walk {
  path: string
  room: WalkRoom
  from: { left: number; top: number; width: number; height: number }
  fromDoor?: boolean
}

interface WalkStore {
  walk: Walk | null
  start: (walk: Walk) => void
  finish: () => void
}

export const useWalkStore = create<WalkStore>((set) => ({
  walk: null,
  start: (walk) => set({ walk }),
  finish: () => set({ walk: null }),
}))
