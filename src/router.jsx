import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import ChatPage from './pages/ChatPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { useAuthStore } from './stores/authStoreContext.js'

const ProtectedRoute = () => {
  const token = useAuthStore((state) => state.token)

  return token ? <Outlet /> : <Navigate to='/login' replace />
}

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path='/' element={<ChatPage />} />
      </Route>
      <Route path='/login' element={<LoginPage />} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
)

export default AppRouter
