import { useEffect, useRef, useState } from 'react'
import { Button, Group, Stack, Text, TextInput } from '@mantine/core'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createMessage } from '../api-client/messages.js'
import { useAuthStore } from '../stores/authStoreContext.js'

const MessageForm = ({ channelId }) => {
  const [draft, setDraft] = useState('')
  const inputRef = useRef(null)
  const submitting = useRef(false)
  const token = useAuthStore((state) => state.token)
  const username = useAuthStore((state) => state.username)
  const queryClient = useQueryClient()
  const { mutate, isPending, isError } = useMutation({
    mutationFn: (message) => createMessage(token, message),
    onSuccess: async () => {
      setDraft('')
      await queryClient.invalidateQueries({ queryKey: ['messages'] })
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

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!draft.trim() || !channelId || isPending || submitting.current) {
      return
    }

    submitting.current = true
    mutate({ body: draft, channelId, username })
  }

  return (
    <Stack component='form' onSubmit={handleSubmit}>
      <TextInput
        ref={inputRef}
        label='Новое сообщение'
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
        disabled={isPending}
      />
      {isError && (
        <Text c='red' role='alert'>
          Не удалось отправить сообщение
        </Text>
      )}
      <Group>
        <Button type='submit' loading={isPending} disabled={!channelId || !draft.trim()}>
          Отправить
        </Button>
      </Group>
    </Stack>
  )
}

export default MessageForm
