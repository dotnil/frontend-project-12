import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { refreshMessageCache } from './refreshMessageCache.js'
import { useAuthStore } from './stores/authStoreContext.js'

export const useChatSocket = (socket) => {
  const token = useAuthStore((state) => state.token)
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!token) {
      return
    }

    const invalidateMessages = () => refreshMessageCache(queryClient)
    socket.on('newMessage', invalidateMessages)
    socket.on('connect', invalidateMessages)

    return () => {
      socket.off('newMessage', invalidateMessages)
      socket.off('connect', invalidateMessages)
    }
  }, [socket, token, queryClient])
}
