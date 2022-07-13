import React from 'react'
import { useDispatch } from 'react-redux'
import { Header, Icon, Modal, Button } from 'semantic-ui-react'

import { AccountStatus } from 'shared/utils/index'
import { ModalName } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import { useStoreData } from 'client/hooks'
import dict from 'dictionary/index'

const NoAccessModal = () => {
  //
  const {
    app: { currentAccountStatus },
    modal: {
      [ModalName.NoAccessModal]: { open },
    },
  } = useStoreData()

  const dispatch = useDispatch()
  const handleClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))

  return (
    <Modal size="mini" open={open} onClose={handleClose}>
      <Header icon={<Icon name="lock" color="red" />} content={dict.modals.noAccess.header} />
      {currentAccountStatus === AccountStatus.UNKNOWN && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonOne}</Modal.Content>
      )}
      {currentAccountStatus === AccountStatus.CREATED && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonTwo}</Modal.Content>
      )}
      {currentAccountStatus === AccountStatus.CONFIRMED && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonThree}</Modal.Content>
      )}
      <Modal.Actions>
        <Button.Group>
          <Button content={dict.modals.buttons.close} onClick={handleClose} />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default NoAccessModal
