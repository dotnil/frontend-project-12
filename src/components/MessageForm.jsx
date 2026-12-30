import { useEffect, useRef } from 'react'
import { Button, Group, Stack, Text, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createMessage } from '../api-client/messages.js'
import { refreshQueryCache } from '../refreshQueryCache.js'
import { useAuthStore } from '../stores/authStoreContext.js'

const MessageForm = ({ channelId, onMessageSent }) => {
  const form = useForm({ mode: 'controlled', initialValues: { body: '' } })
  const inputRef = useRef(null)
  const submitting = useRef(false)
  const token = useAuthStore((state) => state.token)
  const username = useAuthStore((state) => state.username)
  const queryClient = useQueryClient()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (message) => createMessage(token, message),
    networkMode: 'always',
    retry: false,
    onSuccess: async (message) => {
      form.reset()
      onMessageSent(message)
      await refreshQueryCache(queryClient, ['messages'])
    },
    onSettled: () => {
      submitting.current = false
    },
  })

  useEffect(() => {
    if (channelId && !isPending) {
      inputRef.current?.focus()
    }
  }, [channelId, isPending])

  const handleSubmit = ({ body }) => {
    if (!body.trim() || !channelId || isPending || submitting.current) {
      return
    }

    submitting.current = true
    mutate({ body, channelId, username })
  }

  return (
    <Stack component='form' onSubmit={(event) => form.onSubmit(handleSubmit)(event)}>
      <TextInput
        ref={inputRef}
        label='Новое сообщение'
        disabled={isPending}
        {...form.getInputProps('body')}
      />
      {isError && (
        <Text c='red' role='alert'>
          {error?.name === 'NetworkError' ? 'Ошибка соединения' : 'Не удалось отправить сообщение'}
        </Text>
      )}
      <Group>
        <Button type='submit' loading={isPending} disabled={!channelId || !form.values.body.trim()}>
          Отправить
        </Button>
      </Group>
    </Stack>
  )
}

export default MessageForm
