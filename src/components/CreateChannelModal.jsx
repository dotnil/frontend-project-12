import { useEffect, useRef } from 'react'
import { Button, Group, Modal, Stack, Text, TextInput } from '@mantine/core'
import { hasLength, useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createChannel } from '../api-client/channels.js'
import { useAuthStore } from '../stores/authStoreContext.js'
import { useChatStore } from '../stores/chatStoreContext.js'

const CreateChannelModal = ({ opened, channels }) => {
  const token = useAuthStore((state) => state.token)
  const closeModal = useChatStore((state) => state.closeModal)
  const setSelectedChannelId = useChatStore((state) => state.setSelectedChannelId)
  const queryClient = useQueryClient()
  const submitting = useRef(false)
  const form = useForm({
    initialValues: { name: '' },
    validate: {
      name: (value) =>
        hasLength({ min: 3, max: 20 }, 'От 3 до 20 символов')(value) ||
        (channels?.some((channel) => channel.name?.trim() === value.trim())
          ? 'Канал с таким именем уже существует'
          : null),
    },
  })
  const { reset: resetForm } = form
  const { mutate, isPending, isError, error, reset } = useMutation({
    mutationFn: ({ name }) => createChannel(token, { name }),
    networkMode: 'always',
    retry: false,
    onSuccess: async (channel, { query }) => {
      const filters = { queryKey: ['channels'], exact: true }
      if (queryClient.getQueryCache().find(filters) !== query) {
        return
      }

      await queryClient.cancelQueries(filters)
      if (queryClient.getQueryCache().find(filters) !== query) {
        return
      }

      const updatedChannels = queryClient.setQueryData(['channels'], (previous) => {
        if (!previous || previous.some((item) => item.id === channel.id)) {
          return previous
        }
        return [...previous, channel]
      })
      if (updatedChannels) {
        setSelectedChannelId(channel.id)
      }
      closeModal()
      queryClient.invalidateQueries(filters)
    },
    onSettled: () => {
      submitting.current = false
    },
  })

  useEffect(() => {
    if (!opened) {
      resetForm()
      reset()
    }
  }, [opened, resetForm, reset])

  const handleClose = () => {
    if (!submitting.current && !isPending) {
      closeModal()
    }
  }

  const handleSubmit = ({ name }) => {
    if (!channels || submitting.current || isPending) {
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
      opened={opened}
      onClose={handleClose}
      title='Добавить канал'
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
        {!channels && <Text role='alert'>Каналы ещё не загружены</Text>}
        {isError && (
          <Text c='red' role='alert'>
            {error?.name === 'NetworkError' ? 'Ошибка соединения' : 'Не удалось создать канал'}
          </Text>
        )}
        <Group>
          <Button variant='default' onClick={handleClose} disabled={isPending}>
            Отменить
          </Button>
          <Button type='submit' loading={isPending} disabled={!channels}>
            Отправить
          </Button>
        </Group>
      </Stack>
    </Modal>
  )
}

export default CreateChannelModal
