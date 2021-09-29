import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Header, Icon, Modal, Button } from 'semantic-ui-react'

import { AccountStatus } from 'shared/utils/index'
import { ModalName, TStore } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import dict from 'dictionary/index'

type TProps = {
  currentAccountStatus: AccountStatus
  modal: any
}

const NoAccessModal = ({ currentAccountStatus, modal }: TProps) => {
  //
  const dispatch = useDispatch()
  const handleClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))

  return (
    <Modal size="mini" open={modal.open} onClose={handleClose}>
      <Header icon={<Icon name="lock" color="red" />} content={dict.modals.noAccess.header} />
      {currentAccountStatus === AccountStatus.UNKNOWN && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonOne}</Modal.Content>
      )}
      {currentAccountStatus === AccountStatus.CREATED && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonTwo}</Modal.Content>
      )}
      {currentAccountStatus === AccountStatus.CONFIRMED && (
        <Modal.Content>
          {dict.modals.noAccess.description.actionNotAllowedReasonThree}
        </Modal.Content>
      )}
      <Modal.Actions>
        <Button.Group>
          <Button content={dict.modals.buttons.close} onClick={handleClose} />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  modal: store.modal[ModalName.NoAccessModal],
}))(NoAccessModal)
