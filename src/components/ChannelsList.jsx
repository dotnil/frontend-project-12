import { Button, Group, List, Stack, Text, Title } from '@mantine/core'

const ChannelsList = ({
  channels,
  selectedChannelId,
  onSelectChannel,
  onCreateChannel,
  isPending,
  isError,
}) => (
  <Stack>
    <Group justify='space-between' wrap='nowrap'>
      <Title order={2}>Каналы</Title>
      <Button onClick={onCreateChannel}>+</Button>
    </Group>
    {isPending && <Text component='output'>Загрузка каналов...</Text>}
    {isError && <Text role='alert'>Не удалось загрузить каналы</Text>}
    {channels?.length === 0 && <Text>Каналов пока нет</Text>}
    {channels?.length > 0 && (
      <List
        listStyleType='none'
        styles={{ itemWrapper: { display: 'block' }, itemLabel: { display: 'block' } }}
      >
        {channels.map((channel) => (
          <List.Item key={channel.id}>
            <Button
              fullWidth
              justify='flex-start'
              variant={channel.id === selectedChannelId ? 'light' : 'subtle'}
              aria-current={channel.id === selectedChannelId ? 'true' : undefined}
              onClick={() => onSelectChannel(channel.id)}
            >
              <Text span size='md' truncate>
                # {channel.name}
              </Text>
            </Button>
          </List.Item>
        ))}
      </List>
    )}
  </Stack>
)

export default ChannelsList
