import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import App from './App.jsx'

export default async function initializeApplication(_socket) {
  return (
    <MantineProvider>
      <App />
    </MantineProvider>
  )
}
