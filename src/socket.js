import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from './stores/authStoreContext.js'

export const useChatSocket = (socket) => {
  const token = useAuthStore((state) => state.token)
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!token) {
      return
    }

    const handleNewMessage = () => queryClient.invalidateQueries({ queryKey: ['messages'] })
    socket.on('newMessage', handleNewMessage)

    return () => {
      socket.off('newMessage', handleNewMessage)
    }
  }, [socket, token, queryClient])
}
