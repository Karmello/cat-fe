import React from 'react'
import { Header, Icon, Modal, Button } from 'semantic-ui-react'

import dict from 'client/components/dictionary'

const NoAccessModal = ({ isOpen, doClose }) => (
  <Modal size="tiny" open={isOpen} onClose={doClose}>
    <Header icon={<Icon name="lock" color="red" />} content={dict.info} />
    <Modal.Content>{dict.actionNotAllowedInfo}</Modal.Content>
    <Modal.Actions>
      <Button.Group>
        <Button content={dict.close} onClick={doClose} />
      </Button.Group>
    </Modal.Actions>
  </Modal>
)

export default NoAccessModal
