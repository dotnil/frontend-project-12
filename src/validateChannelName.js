import { hasLength } from '@mantine/form'

export const validateChannelName = (value, channels, channelId) =>
  hasLength({ min: 3, max: 20 }, 'От 3 до 20 символов')(value) ||
  (channels?.some((channel) => channel.id !== channelId && channel.name?.trim() === value.trim())
    ? 'Канал с таким именем уже существует'
    : null)
