import { BrowserRouter, Route, Routes } from 'react-router'
import ChatPage from './pages/ChatPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<ChatPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
)

export default AppRouter
