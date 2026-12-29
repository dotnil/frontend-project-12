export const loginPath = () => '/api/v1/login'
export const channelsPath = () => '/api/v1/channels'
export const channelPath = (channelId) => `${channelsPath()}/${encodeURIComponent(channelId)}`
export const messagesPath = () => '/api/v1/messages'
