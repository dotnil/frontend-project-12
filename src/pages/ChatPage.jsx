import { Container, List, Stack, Text, Title } from '@mantine/core'
import { useQuery } from '@tanstack/react-query'
import { getChannels } from '../api-client/channels.js'
import { getMessages } from '../api-client/messages.js'
import { useAuthStore } from '../stores/authStoreContext.js'

const ChatPage = () => {
  const token = useAuthStore((state) => state.token)
  const channelsQuery = useQuery({
    queryKey: ['channels'],
    queryFn: ({ signal }) => getChannels(token, signal),
  })
  const messagesQuery = useQuery({
    queryKey: ['messages'],
    queryFn: ({ signal }) => getMessages(token, signal),
  })

  return (
    <Container>
      <Stack>
        <Title>Hexlet Chat</Title>
        {channelsQuery.isPending && <Text component='output'>Загрузка каналов...</Text>}
        {channelsQuery.isError && <Text role='alert'>Не удалось загрузить каналы</Text>}
        {channelsQuery.data && (
          <List>
            {channelsQuery.data.map((channel) => (
              <List.Item key={channel.id}># {channel.name}</List.Item>
            ))}
          </List>
        )}
        <Title order={2}>Сообщения</Title>
        {messagesQuery.isPending && <Text component='output'>Загрузка сообщений...</Text>}
        {messagesQuery.isError && <Text role='alert'>Не удалось загрузить сообщения</Text>}
        {messagesQuery.data?.length === 0 && <Text>Сообщений пока нет</Text>}
        {messagesQuery.data?.length > 0 && (
          <List>
            {messagesQuery.data.map((message) => (
              <List.Item key={message.id}>
                {message.username}: {message.body}
              </List.Item>
            ))}
          </List>
        )}
      </Stack>
    </Container>
  )
}

export default ChatPage
