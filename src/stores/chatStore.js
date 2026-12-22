import { createStore } from 'zustand/vanilla'

export const createChatStore = () =>
  createStore((set) => ({
    selectedChannelId: null,
    setSelectedChannelId: (selectedChannelId) => set({ selectedChannelId }),
    resetChat: () => set({ selectedChannelId: null }),
  }))
