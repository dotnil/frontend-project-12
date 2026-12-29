import { useLayoutEffect, useRef } from 'react'
import { List, ScrollArea, Stack, Text, Title } from '@mantine/core'
import MessageForm from './MessageForm.jsx'

const ChatPanel = ({ channel, messages, isPending, isError }) => {
  const viewportRef = useRef(null)
  const previousMessageIds = useRef(null)
  const pendingMessageId = useRef(null)
  const nearBottom = useRef(true)

  const scrollToBottom = () => {
    const viewport = viewportRef.current
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight
      nearBottom.current = true
    }
  }

  const handleMessageSent = (message) => {
    if (!viewportRef.current) {
      return
    }

    if (previousMessageIds.current?.has(message.id)) {
      scrollToBottom()
    } else {
      pendingMessageId.current = message.id
    }
  }

  const handleScroll = () => {
    const viewport = viewportRef.current
    if (viewport) {
      nearBottom.current = viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 80
    }
  }

  useLayoutEffect(() => {
    if (!channel || !messages) {
      return
    }

    const messageIds = new Set(messages.map((message) => message.id))
    const initialLoad = previousMessageIds.current === null
    const hasNewMessages =
      !initialLoad && messages.some((message) => !previousMessageIds.current.has(message.id))
    const sentMessageVisible =
      pendingMessageId.current !== null && messageIds.has(pendingMessageId.current)

    if (initialLoad || sentMessageVisible || (hasNewMessages && nearBottom.current)) {
      scrollToBottom()
    }
    if (sentMessageVisible) {
      pendingMessageId.current = null
    }
    previousMessageIds.current = messageIds
  }, [channel, messages])

  return (
    <Stack h='100%' mih={0}>
      {channel && (
        <Title order={2} style={{ overflowWrap: 'anywhere' }}>
          # {channel.name}
        </Title>
      )}
      {channel && messages && <Text>Сообщений: {messages.length}</Text>}
      <ScrollArea
        flex={1}
        mih={0}
        scrollbars='y'
        styles={{ content: { display: 'block' } }}
        viewportRef={viewportRef}
        onScrollPositionChange={handleScroll}
        viewportProps={{ tabIndex: 0, role: 'region', 'aria-label': 'Сообщения' }}
      >
        {isPending && <Text component='output'>Загрузка сообщений...</Text>}
        {isError && <Text role='alert'>Не удалось загрузить сообщения</Text>}
        {channel && messages?.length === 0 && <Text>Сообщений пока нет</Text>}
        {channel && messages?.length > 0 && (
          <List
            styles={{
              itemWrapper: { display: 'block' },
              itemLabel: { display: 'block', overflowWrap: 'anywhere' },
            }}
          >
            {messages.map((message) => (
              <List.Item key={message.id}>
                {message.username}: {message.body}
              </List.Item>
            ))}
          </List>
        )}
      </ScrollArea>
      <MessageForm channelId={channel?.id} onMessageSent={handleMessageSent} />
    </Stack>
  )
}

export default ChatPanel
