import { persist } from 'zustand/middleware'
import { createStore } from 'zustand/vanilla'

export const createAuthStore = () =>
  createStore(
    persist(
      (set) => ({
        token: null,
        username: null,
        setAuth: ({ token, username }) => set({ token, username }),
        clearAuth: () => set({ token: null, username: null }),
      }),
      {
        name: 'hexlet-chat-auth',
        partialize: ({ token, username }) => ({ token, username }),
      },
    ),
  )
