// src/app/store/devViewerStore.ts
import { create } from "zustand"

interface DevViewerStore {
  data: Record<string, any> | null
  isOpen: boolean
  openViewer: (data: Record<string, any>) => void
  closeViewer: () => void
}

export const useDevViewerStore = create<DevViewerStore>((set) => ({
  data: null,
  isOpen: false,
  openViewer: (data) => set({ data, isOpen: true }),
  closeViewer: () => set({ isOpen: false, data: null }),
}))
