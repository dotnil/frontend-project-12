import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.jsx'
import { createAuthStore } from './stores/authStore.js'
import { AuthStoreContext } from './stores/authStoreContext.js'
import { createChatStore } from './stores/chatStore.js'
import { ChatStoreContext } from './stores/chatStoreContext.js'

export default async function initializeApplication(socket) {
  const authStore = createAuthStore()
  const chatStore = createChatStore()
  const handleUnauthorized = (error) => {
    const { token, clearAuth } = authStore.getState()
    if (error.status === 401 && token) {
      clearAuth()
    }
  }
  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleUnauthorized }),
    mutationCache: new MutationCache({ onError: handleUnauthorized }),
    defaultOptions: {
      queries: {
        retry: (failureCount, error) => error.status !== 401 && failureCount < 3,
      },
    },
  })

  authStore.subscribe((state, previousState) => {
    if (state.token !== previousState.token) {
      queryClient.clear()
      chatStore.getState().resetChat()
    }
  })

  return (
    <MantineProvider>
      <QueryClientProvider client={queryClient}>
        <AuthStoreContext value={authStore}>
          <ChatStoreContext value={chatStore}>
            <App socket={socket} />
          </ChatStoreContext>
        </AuthStoreContext>
      </QueryClientProvider>
    </MantineProvider>
  )
}
