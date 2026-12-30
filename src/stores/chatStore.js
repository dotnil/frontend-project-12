import { createStore } from 'zustand/vanilla'

export const createChatStore = () =>
  createStore((set) => ({
    selectedChannelId: null,
    activeModal: null,
    setSelectedChannelId: (selectedChannelId) => set({ selectedChannelId }),
    openModal: (modal) => set({ activeModal: modal }),
    closeModal: () => set({ activeModal: null }),
    resetChat: () => set({ selectedChannelId: null, activeModal: null }),
  }))
