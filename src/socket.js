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
    const refreshOnConnect = () => {
      invalidateChannels()
      invalidateMessages()
    }

    socket.on('newMessage', invalidateMessages)
    socket.on('newChannel', invalidateChannels)
    socket.on('renameChannel', invalidateChannels)
    socket.on('connect', refreshOnConnect)

    return () => {
      socket.off('newMessage', invalidateMessages)
      socket.off('newChannel', invalidateChannels)
      socket.off('renameChannel', invalidateChannels)
      socket.off('connect', refreshOnConnect)
    }
  }, [socket, token, queryClient])
}
