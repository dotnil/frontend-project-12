import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { refreshQueryCache } from './refreshQueryCache.js'
import { useAuthStore } from './stores/authStoreContext.js'

export const useChatSocket = (socket) => {
  const token = useAuthStore((state) => state.token)
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!token) {
      return
    }

    const invalidateMessages = () => refreshQueryCache(queryClient, ['messages'])
    const invalidateChannels = () => refreshQueryCache(queryClient, ['channels'])
    const refreshChatCaches = () => {
      invalidateChannels()
      invalidateMessages()
    }

    socket.on('newMessage', invalidateMessages)
    socket.on('newChannel', invalidateChannels)
    socket.on('renameChannel', invalidateChannels)
    socket.on('removeChannel', refreshChatCaches)
    socket.on('connect', refreshChatCaches)

    return () => {
      socket.off('newMessage', invalidateMessages)
      socket.off('newChannel', invalidateChannels)
      socket.off('renameChannel', invalidateChannels)
      socket.off('removeChannel', refreshChatCaches)
      socket.off('connect', refreshChatCaches)
    }
  }, [socket, token, queryClient])
}
