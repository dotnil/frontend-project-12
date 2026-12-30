import { useEffect, useRef } from 'react'
import { Box, Container, Flex, Stack, Title } from '@mantine/core'
import { useQuery } from '@tanstack/react-query'
import { getChannels } from '../api-client/channels.js'
import { getMessages } from '../api-client/messages.js'
import ChannelModals from '../components/ChannelModals.jsx'
import ChannelsList from '../components/ChannelsList.jsx'
import ChatPanel from '../components/ChatPanel.jsx'
import { useAuthStore } from '../stores/authStoreContext.js'
import { useChatStore } from '../stores/chatStoreContext.js'

const ChatPage = () => {
  const token = useAuthStore((state) => state.token)
  const selectedChannelId = useChatStore((state) => state.selectedChannelId)
  const setSelectedChannelId = useChatStore((state) => state.setSelectedChannelId)
  const openModal = useChatStore((state) => state.openModal)
  const activeModal = useChatStore((state) => state.activeModal)
  const modalTrigger = useRef(null)
  const createChannelButton = useRef(null)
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
    if (!channels || channels.some((channel) => channel.id === selectedChannelId)) {
      return
    }

    const defaultChannel =
      channels.find((channel) => channel.name === 'general' && !channel.removable) ??
      channels.find((channel) => !channel.removable)

    const defaultChannelId = defaultChannel?.id ?? null
    if (selectedChannelId !== defaultChannelId) {
      setSelectedChannelId(defaultChannelId)
    }
  }, [channels, selectedChannelId, setSelectedChannelId])

  useEffect(() => {
    if (activeModal === null && modalTrigger.current) {
      if (
        !modalTrigger.current.isConnected &&
        selectedChannelId !== null &&
        !channels?.some((channel) => channel.id === selectedChannelId)
      ) {
        return
      }

      const focusTarget = modalTrigger.current.isConnected
        ? modalTrigger.current
        : createChannelButton.current
      focusTarget?.focus({ preventScroll: true })
      modalTrigger.current = null
    }
  }, [activeModal, channels, selectedChannelId])

  return (
    <Container h='100dvh'>
      <Stack h='100%' py='md'>
        <Title>Hexlet Chat</Title>
        <Flex direction={{ base: 'column', xs: 'row' }} gap='md' flex={1} mih={0}>
          <Box
            w={{ base: '100%', xs: '33.333%' }}
            mah={{ base: '30%', xs: '100%' }}
            miw={0}
            mih={0}
            style={{ overflowY: 'auto', flexShrink: 0 }}
          >
            <ChannelsList
              channels={channels}
              selectedChannelId={selectedChannelId}
              onSelectChannel={setSelectedChannelId}
              onCreateChannel={() => {
                modalTrigger.current = createChannelButton.current
                openModal({ type: 'createChannel' })
              }}
              createButtonRef={createChannelButton}
              onRenameChannel={(channelId, menuButton) => {
                modalTrigger.current = menuButton
                openModal({ type: 'renameChannel', channelId })
              }}
              onRemoveChannel={(channelId, menuButton) => {
                modalTrigger.current = menuButton
                openModal({ type: 'removeChannel', channelId })
              }}
              isPending={channelsQuery.isPending}
              isError={channelsQuery.isError}
            />
          </Box>
          <Box flex={1} miw={0} mih={0}>
            <ChatPanel
              key={activeChannel?.id}
              channel={activeChannel}
              messages={messages}
              isPending={messagesQuery.isPending}
              isError={messagesQuery.isError}
            />
          </Box>
        </Flex>
        <ChannelModals channels={channels} />
      </Stack>
    </Container>
  )
}

export default ChatPage
