import { useChatStore } from '../stores/chatStoreContext.js'
import CreateChannelModal from './CreateChannelModal.jsx'
import RenameChannelModal from './RenameChannelModal.jsx'
import RemoveChannelModal from './RemoveChannelModal.jsx'

const ChannelModals = ({ channels }) => {
  const activeModal = useChatStore((state) => state.activeModal)

  return (
    <>
      {activeModal?.type === 'createChannel' && <CreateChannelModal channels={channels} />}
      {activeModal?.type === 'renameChannel' && (
        <RenameChannelModal channelId={activeModal.channelId} channels={channels} />
      )}
      {activeModal?.type === 'removeChannel' && (
        <RemoveChannelModal channelId={activeModal.channelId} channels={channels} />
      )}
    </>
  )
}

export default ChannelModals
