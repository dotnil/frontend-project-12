import { loginPath } from './routes.js'

export const login = async (credentials) => {
  const response = await fetch(loginPath(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    const error = new Error('Login request failed')
    error.status = response.status
    throw error
  }

  return response.json()
}
