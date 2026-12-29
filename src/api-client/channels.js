import { requestJson } from './request.js'
import { channelsPath } from './routes.js'

export const getChannels = (token, signal) => requestJson(channelsPath(), { token, signal })

export const createChannel = (token, channel) =>
  requestJson(channelsPath(), { method: 'POST', token, body: channel })
