import { useRef } from 'react'
import { Button, Group, Modal, Stack, Text } from '@mantine/core'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { removeChannel } from '../api-client/channels.js'
import { useAuthStore } from '../stores/authStoreContext.js'
import { useChatStore } from '../stores/chatStoreContext.js'

const RemoveChannelModal = ({ channelId, channels }) => {
  const token = useAuthStore((state) => state.token)
  const closeModal = useChatStore((state) => state.closeModal)
  const queryClient = useQueryClient()
  const submitting = useRef(false)
  const channel = channels?.find((item) => item.id === channelId)
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: () => removeChannel(token, channelId),
    networkMode: 'always',
    retry: false,
    onSuccess: async (_, { query }) => {
      const channelFilters = { queryKey: ['channels'], exact: true }
      const messageFilters = { queryKey: ['messages'], exact: true }
      if (queryClient.getQueryCache().find(channelFilters) !== query) {
        return
      }

      await Promise.all([
        queryClient.cancelQueries(channelFilters),
        queryClient.cancelQueries(messageFilters),
      ])
      if (queryClient.getQueryCache().find(channelFilters) !== query) {
        return
      }

      queryClient.setQueryData(['channels'], (previous) =>
        previous?.filter((item) => item.id !== channelId),
      )
      queryClient.setQueryData(['messages'], (previous) =>
        previous?.filter((message) => message.channelId !== channelId),
      )
      closeModal()
      queryClient.invalidateQueries(channelFilters)
      queryClient.invalidateQueries(messageFilters)
    },
    onSettled: () => {
      submitting.current = false
    },
  })

  const handleClose = () => {
    if (!submitting.current && !isPending) {
      closeModal()
    }
  }

  const handleRemove = () => {
    if (!channel?.removable || submitting.current || isPending) {
      return
    }

    const query = queryClient.getQueryCache().find({ queryKey: ['channels'], exact: true })
    if (!query?.state.data?.some((item) => item.id === channelId && item.removable)) {
      return
    }

    submitting.current = true
    mutate({ query })
  }

  return (
    <Modal
      opened
      onClose={handleClose}
      title='Удалить канал'
      centered
      closeOnEscape={!isPending}
      closeOnClickOutside={!isPending}
      closeButtonProps={{ 'aria-label': 'Закрыть', disabled: isPending }}
    >
      <Stack>
        {channel && <Text>Канал: # {channel.name}</Text>}
        <Text>Уверены?</Text>
        {!channel?.removable && <Text role='alert'>Канал недоступен для удаления</Text>}
        {isError && (
          <Text c='red' role='alert'>
            {error?.name === 'NetworkError' ? 'Ошибка соединения' : 'Не удалось удалить канал'}
          </Text>
        )}
        <Group justify='flex-end'>
          <Button variant='default' onClick={handleClose} disabled={isPending} data-autofocus>
            Отменить
          </Button>
          <Button
            color='red'
            onClick={handleRemove}
            loading={isPending}
            disabled={!channel?.removable}
          >
            Удалить
          </Button>
        </Group>
      </Stack>
    </Modal>
  )
}

export default RemoveChannelModal
