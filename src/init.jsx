import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.jsx'
import { createAuthStore } from './stores/authStore.js'
import { AuthStoreContext } from './stores/authStoreContext.js'

export default async function initializeApplication(_socket) {
  const authStore = createAuthStore()
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        const { token, clearAuth } = authStore.getState()
        if (error.status === 401 && token) {
          clearAuth()
        }
      },
    }),
    defaultOptions: {
      queries: {
        retry: (failureCount, error) => error.status !== 401 && failureCount < 3,
      },
    },
  })

  authStore.subscribe((state, previousState) => {
    if (state.token !== previousState.token) {
      queryClient.clear()
    }
  })

  return (
    <MantineProvider>
      <QueryClientProvider client={queryClient}>
        <AuthStoreContext value={authStore}>
          <App />
        </AuthStoreContext>
      </QueryClientProvider>
    </MantineProvider>
  )
}
