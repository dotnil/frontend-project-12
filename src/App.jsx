import AppRouter from './router.jsx'
import { useChatSocket } from './socket.js'

const App = ({ socket }) => {
  useChatSocket(socket)

  return <AppRouter />
}

export default App
