import { useRef } from 'react'
import {
  AccordionChevron,
  ActionIcon,
  Button,
  Group,
  List,
  Menu,
  Stack,
  Text,
  Title,
} from '@mantine/core'

const ChannelsList = ({
  channels,
  selectedChannelId,
  onSelectChannel,
  onCreateChannel,
  onRenameChannel,
  onRemoveChannel,
  createButtonRef,
  isPending,
  isError,
}) => {
  const menuButton = useRef(null)

  return (
    <Stack>
      <Group justify='space-between' wrap='nowrap'>
        <Title order={2}>Каналы</Title>
        <Button ref={createButtonRef} onClick={onCreateChannel}>
          +
        </Button>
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
              <Group gap={0} wrap='nowrap'>
                <Button
                  flex={1}
                  miw={0}
                  justify='flex-start'
                  variant={channel.id === selectedChannelId ? 'light' : 'subtle'}
                  aria-current={channel.id === selectedChannelId ? 'true' : undefined}
                  onClick={() => onSelectChannel(channel.id)}
                  styles={{ label: { overflow: 'hidden' } }}
                >
                  <Text span size='md' truncate>
                    # {channel.name}
                  </Text>
                </Button>
                {channel.removable && (
                  <Menu position='bottom-end'>
                    <Menu.Target>
                      <ActionIcon
                        variant='subtle'
                        size='lg'
                        aria-label='Управление каналом'
                        onClick={(event) => {
                          menuButton.current = event.currentTarget
                        }}
                      >
                        <AccordionChevron aria-hidden='true' />
                      </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item onClick={() => onRemoveChannel(channel.id, menuButton.current)}>
                        Удалить
                      </Menu.Item>
                      <Menu.Item onClick={() => onRenameChannel(channel.id, menuButton.current)}>
                        Переименовать
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                )}
              </Group>
            </List.Item>
          ))}
        </List>
      )}
    </Stack>
  )
}

export default ChannelsList
