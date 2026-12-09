import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { io } from 'socket.io-client'

import init from './init.jsx'

const app = async () => {
  const root = createRoot(document.getElementById('root'))
  const socket = io()
  const application = await init(socket)

  root.render(<StrictMode>{application}</StrictMode>)
}

app()
