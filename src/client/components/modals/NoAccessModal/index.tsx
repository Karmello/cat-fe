import React from 'react'
import { Header, Icon, Modal, Button } from 'semantic-ui-react'

import dict from 'dictionary/index'
import { TRemoteData } from 'utils/index'

type TProps = {
  isOpen: boolean
  doClose: () => void
  remoteData: TRemoteData
}

const NoAccessModal = ({ isOpen, doClose, remoteData }: TProps) => {
  //
  const { user } = remoteData

  return (
    <Modal size="tiny" open={isOpen} onClose={doClose}>
      <Header icon={<Icon name="lock" color="red" />} content={dict.modals.noAccess.header} />
      {!user && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonOne}</Modal.Content>
      )}
      {user && !user.active && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonTwo}</Modal.Content>
      )}
      <Modal.Actions>
        <Button.Group>
          <Button content={dict.modals.buttons.close} onClick={doClose} />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default NoAccessModal
