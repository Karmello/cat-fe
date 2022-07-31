import React from 'react'
import { useDispatch } from 'react-redux'
import { Header, Icon, Modal, Button } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useStoreData } from 'client/hooks'
import dict from 'client/dictionary'

const NoAccessModal = () => {
  const {
    app: { currentAccountStatus },
    modal,
  } = useStoreData()

  const { open } = modal.NoAccessModal

  const dispatch = useDispatch()
  const onClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))

  return (
    <Modal size="mini" open={open} onClose={onClose}>
      <Header
        icon={<Icon name="lock" color="red" />}
        content={dict.modals.noAccess.header}
      />
      {currentAccountStatus === AccountStatus.UNKNOWN && (
        <Modal.Content>
          {dict.modals.noAccess.description.actionNotAllowedReasonOne}
        </Modal.Content>
      )}
      {currentAccountStatus === AccountStatus.CREATED && (
        <Modal.Content>
          {dict.modals.noAccess.description.actionNotAllowedReasonTwo}
        </Modal.Content>
      )}
      {currentAccountStatus === AccountStatus.CONFIRMED && (
        <Modal.Content>
          {dict.modals.noAccess.description.actionNotAllowedReasonThree}
        </Modal.Content>
      )}
      <Modal.Actions>
        <Button.Group>
          <Button content={dict.modals.buttons.close} onClick={onClose} />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default NoAccessModal
