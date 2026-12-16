import { createContext, useContext } from 'react'
import { useStore } from 'zustand'

export const AuthStoreContext = createContext(null)

export const useAuthStore = (selector) => {
  const store = useContext(AuthStoreContext)

  if (!store) {
    throw new Error('useAuthStore must be used within AuthStoreContext.Provider')
  }

  return useStore(store, selector)
}
