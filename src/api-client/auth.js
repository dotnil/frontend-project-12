import { requestJson } from './request.js'
import { loginPath } from './routes.js'

export const login = (credentials) =>
  requestJson(loginPath(), { method: 'POST', body: credentials })
