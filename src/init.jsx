import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import App from './App.jsx'
import { createAuthStore } from './stores/authStore.js'
import { AuthStoreContext } from './stores/authStoreContext.js'

export default async function initializeApplication(_socket) {
  const authStore = createAuthStore()

  return (
    <MantineProvider>
      <AuthStoreContext.Provider value={authStore}>
        <App />
      </AuthStoreContext.Provider>
    </MantineProvider>
  )
}
