import { List, Stack, Text, Title } from '@mantine/core'

const ChannelsList = ({ channels, selectedChannelId, isPending, isError }) => (
  <Stack>
    <Title order={2}>Каналы</Title>
    {isPending && <Text component='output'>Загрузка каналов...</Text>}
    {isError && <Text role='alert'>Не удалось загрузить каналы</Text>}
    {channels?.length === 0 && <Text>Каналов пока нет</Text>}
    {channels?.length > 0 && (
      <List>
        {channels.map((channel) => (
          <List.Item key={channel.id}>
            <Text
              component='span'
              fw={channel.id === selectedChannelId ? 700 : 400}
              c={channel.id === selectedChannelId ? 'blue' : undefined}
              aria-current={channel.id === selectedChannelId ? 'true' : undefined}
            >
              # {channel.name}
            </Text>
          </List.Item>
        ))}
      </List>
    )}
  </Stack>
)

export default ChannelsList
