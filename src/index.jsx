import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { io } from 'socket.io-client'
import init from './init.jsx'

const socket = io()

init(socket).then((application) => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>{application}</StrictMode>,
  )
})
