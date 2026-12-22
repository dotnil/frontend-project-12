import { useEffect } from 'react'
import { Container, Grid, Stack, Title } from '@mantine/core'
import { useQuery } from '@tanstack/react-query'
import { getChannels } from '../api-client/channels.js'
import { getMessages } from '../api-client/messages.js'
import ChannelsList from '../components/ChannelsList.jsx'
import ChatPanel from '../components/ChatPanel.jsx'
import { useAuthStore } from '../stores/authStoreContext.js'
import { useChatStore } from '../stores/chatStoreContext.js'

const ChatPage = () => {
  const token = useAuthStore((state) => state.token)
  const selectedChannelId = useChatStore((state) => state.selectedChannelId)
  const setSelectedChannelId = useChatStore((state) => state.setSelectedChannelId)
  const channelsQuery = useQuery({
    queryKey: ['channels'],
    queryFn: ({ signal }) => getChannels(token, signal),
  })
  const messagesQuery = useQuery({
    queryKey: ['messages'],
    queryFn: ({ signal }) => getMessages(token, signal),
  })

  const channels = channelsQuery.data
  const activeChannel = channels?.find((channel) => channel.id === selectedChannelId)
  const messages = messagesQuery.data?.filter((message) => message.channelId === activeChannel?.id)

  useEffect(() => {
    if (selectedChannelId !== null || !channels) {
      return
    }

    const defaultChannel =
      channels.find((channel) => channel.name === 'general' && !channel.removable) ??
      channels.find((channel) => !channel.removable)

    if (defaultChannel) {
      setSelectedChannelId(defaultChannel.id)
    }
  }, [channels, selectedChannelId, setSelectedChannelId])

  return (
    <Container>
      <Stack>
        <Title>Hexlet Chat</Title>
        <Grid>
          <Grid.Col span={4}>
            <ChannelsList
              channels={channels}
              selectedChannelId={selectedChannelId}
              isPending={channelsQuery.isPending}
              isError={channelsQuery.isError}
            />
          </Grid.Col>
          <Grid.Col span={8}>
            <ChatPanel
              channel={activeChannel}
              messages={messages}
              isPending={messagesQuery.isPending}
              isError={messagesQuery.isError}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </Container>
  )
}

export default ChatPage
