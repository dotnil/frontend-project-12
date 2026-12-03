import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const chatServerAddress = 'http://127.0.0.1:5001'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': chatServerAddress,
      '/socket.io': {
        target: chatServerAddress,
        ws: true,
      },
    },
  },
})
