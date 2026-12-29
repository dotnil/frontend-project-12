import { useChatStore } from '../stores/chatStoreContext.js'
import CreateChannelModal from './CreateChannelModal.jsx'
import RenameChannelModal from './RenameChannelModal.jsx'

const ChannelModals = ({ channels }) => {
  const activeModal = useChatStore((state) => state.activeModal)

  return (
    <>
      <CreateChannelModal opened={activeModal?.type === 'createChannel'} channels={channels} />
      {activeModal?.type === 'renameChannel' && (
        <RenameChannelModal channelId={activeModal.channelId} channels={channels} />
      )}
    </>
  )
}

export default ChannelModals
