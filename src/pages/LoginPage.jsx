import { Button, Container, PasswordInput, Stack, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  })

  return (
    <Container size={420}>
      <Stack component='form' onSubmit={(event) => event.preventDefault()}>
        <Title>Вход</Title>
        <TextInput label='Имя пользователя' {...form.getInputProps('username')} />
        <PasswordInput label='Пароль' {...form.getInputProps('password')} />
        <Button type='submit'>Войти</Button>
      </Stack>
    </Container>
  )
}

export default LoginPage
