import { List, Stack, Text, Title } from '@mantine/core'
import MessageForm from './MessageForm.jsx'

const ChatPanel = ({ channel, messages, isPending, isError }) => (
  <Stack>
    {channel && <Title order={2}># {channel.name}</Title>}
    {channel && messages && <Text>Сообщений: {messages.length}</Text>}
    {isPending && <Text component='output'>Загрузка сообщений...</Text>}
    {isError && <Text role='alert'>Не удалось загрузить сообщения</Text>}
    {channel && messages?.length === 0 && <Text>Сообщений пока нет</Text>}
    {channel && messages?.length > 0 && (
      <List>
        {messages.map((message) => (
          <List.Item key={message.id}>
            {message.username}: {message.body}
          </List.Item>
        ))}
      </List>
    )}
    <MessageForm channelId={channel?.id} />
  </Stack>
)

export default ChatPanel
