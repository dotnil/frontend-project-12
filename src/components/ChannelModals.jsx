import { Button, Modal } from '@mantine/core'
import { useChatStore } from '../stores/chatStoreContext.js'

const ChannelModals = () => {
  const activeModal = useChatStore((state) => state.activeModal)
  const closeModal = useChatStore((state) => state.closeModal)

  return (
    <Modal
      opened={activeModal?.type === 'createChannel'}
      onClose={closeModal}
      title='Добавить канал'
      closeButtonProps={{ 'aria-label': 'Закрыть' }}
    >
      <Button variant='default' onClick={closeModal}>
        Отменить
      </Button>
    </Modal>
  )
}

export default ChannelModals
