import { useRef } from 'react'
import { Button, Group, Modal, Stack, Text, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { renameChannel } from '../api-client/channels.js'
import { useAuthStore } from '../stores/authStoreContext.js'
import { useChatStore } from '../stores/chatStoreContext.js'
import { validateChannelName } from '../validateChannelName.js'

const RenameChannelModal = ({ channelId, channels }) => {
  const token = useAuthStore((state) => state.token)
  const closeModal = useChatStore((state) => state.closeModal)
  const queryClient = useQueryClient()
  const submitting = useRef(false)
  const channel = channels?.find((item) => item.id === channelId)
  const form = useForm({
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: (value) => validateChannelName(value, channels, channelId),
    },
  })
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: ({ name }) => renameChannel(token, channelId, { name }),
    networkMode: 'always',
    retry: false,
    onSuccess: async (renamedChannel, { query }) => {
      const filters = { queryKey: ['channels'], exact: true }
      if (queryClient.getQueryCache().find(filters) !== query) {
        return
      }

      await queryClient.cancelQueries(filters)
      if (queryClient.getQueryCache().find(filters) !== query) {
        return
      }

      queryClient.setQueryData(['channels'], (previous) =>
        previous?.map((item) => (item.id === renamedChannel.id ? renamedChannel : item)),
      )
      closeModal()
      queryClient.invalidateQueries(filters)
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

  const handleSubmit = ({ name }) => {
    if (!channel || submitting.current || isPending) {
      return
    }

    const query = queryClient.getQueryCache().find({ queryKey: ['channels'], exact: true })
    if (!query) {
      return
    }

    submitting.current = true
    mutate({ name: name.trim(), query })
  }

  return (
    <Modal
      opened
      onClose={handleClose}
      title='Переименовать канал'
      centered
      closeOnEscape={!isPending}
      closeOnClickOutside={!isPending}
      closeButtonProps={{ 'aria-label': 'Закрыть', disabled: isPending }}
    >
      <Stack component='form' onSubmit={(event) => form.onSubmit(handleSubmit)(event)}>
        <TextInput
          label='Имя канала'
          data-autofocus
          disabled={isPending}
          {...form.getInputProps('name')}
        />
        {!channel && <Text role='alert'>Канал не найден</Text>}
        {isError && (
          <Text c='red' role='alert'>
            {error?.name === 'NetworkError'
              ? 'Ошибка соединения'
              : error?.status === 404
                ? 'Канал не найден'
                : 'Не удалось переименовать канал'}
          </Text>
        )}
        <Group justify='flex-end'>
          <Button variant='default' onClick={handleClose} disabled={isPending}>
            Отменить
          </Button>
          <Button type='submit' loading={isPending} disabled={!channel}>
            Отправить
          </Button>
        </Group>
      </Stack>
    </Modal>
  )
}

export default RenameChannelModal
