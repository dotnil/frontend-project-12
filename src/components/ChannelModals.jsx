import { useChatStore } from '../stores/chatStoreContext.js'
import CreateChannelModal from './CreateChannelModal.jsx'

const ChannelModals = ({ channels }) => {
  const activeModal = useChatStore((state) => state.activeModal)

  return <CreateChannelModal opened={activeModal?.type === 'createChannel'} channels={channels} />
}

export default ChannelModals
