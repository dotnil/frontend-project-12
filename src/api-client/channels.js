import { requestJson } from './request.js'
import { channelPath, channelsPath } from './routes.js'

export const getChannels = (token, signal) => requestJson(channelsPath(), { token, signal })

export const createChannel = (token, channel) =>
  requestJson(channelsPath(), { method: 'POST', token, body: channel })

export const renameChannel = (token, channelId, channel) =>
  requestJson(channelPath(channelId), { method: 'PATCH', token, body: channel })

export const removeChannel = (token, channelId) =>
  requestJson(channelPath(channelId), { method: 'DELETE', token })
