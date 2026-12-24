import { requestJson } from './request.js'
import { messagesPath } from './routes.js'

export const getMessages = (token, signal) => requestJson(messagesPath(), { token, signal })

export const createMessage = (token, message) =>
  requestJson(messagesPath(), { method: 'POST', token, body: message })
