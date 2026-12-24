import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { Button, Container, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'
import { login } from '../api-client/auth.js'
import { useAuthStore } from '../stores/authStoreContext.js'

const LoginPage = () => {
  const [error, setError] = useState(null)
  const pendingRequest = useRef(null)
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
    onValuesChange: () => setError(null),
  })

  const handleSubmit = (credentials) => {
    if (pendingRequest.current) {
      return pendingRequest.current
    }

    setError(null)
    pendingRequest.current = (async () => {
      try {
        const user = await login(credentials)
        setAuth(user)
        navigate('/', { replace: true })
      } catch (requestError) {
        if (requestError.name === 'UnauthorizedError') {
          setError('Неверные имя пользователя или пароль')
        } else if (requestError.name === 'NetworkError') {
          setError('Ошибка соединения')
        } else {
          setError('Не удалось выполнить вход')
        }
      }
    })().finally(() => {
      pendingRequest.current = null
    })
    return pendingRequest.current
  }

  return (
    <Container size={420}>
      <Stack component='form' onSubmit={(event) => form.onSubmit(handleSubmit)(event)}>
        <Title>Вход</Title>
        <TextInput label='Ваш ник' disabled={form.submitting} {...form.getInputProps('username')} />
        <PasswordInput
          label='Пароль'
          disabled={form.submitting}
          {...form.getInputProps('password')}
        />
        {error && (
          <Text c='red' role='alert'>
            {error}
          </Text>
        )}
        <Button type='submit' loading={form.submitting}>
          Войти
        </Button>
      </Stack>
    </Container>
  )
}

export default LoginPage
