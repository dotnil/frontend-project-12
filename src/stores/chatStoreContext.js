import { createContext, useContext } from 'react'
import { useStore } from 'zustand'

export const ChatStoreContext = createContext(null)

export const useChatStore = (selector) => {
  const store = useContext(ChatStoreContext)

  if (!store) {
    throw new Error('useChatStore must be used within a ChatStoreContext provider')
  }

  return useStore(store, selector)
}
