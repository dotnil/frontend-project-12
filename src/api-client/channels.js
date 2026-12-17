import { requestJson } from './request.js'
import { channelsPath } from './routes.js'

export const getChannels = (token, signal) => requestJson(channelsPath(), { token, signal })
