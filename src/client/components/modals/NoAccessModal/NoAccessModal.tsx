import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Header, Icon, Modal, Button } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { ModalName, TStore } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import dict from 'dictionary/index'

type TProps = {
  user: IUser
  modal: any
}

const NoAccessModal = ({ user, modal }: TProps) => {
  //
  const dispatch = useDispatch()
  const handleClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))

  return (
    <Modal size="tiny" open={modal.open} onClose={handleClose}>
      <Header icon={<Icon name="lock" color="red" />} content={dict.modals.noAccess.header} />
      {!user && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonOne}</Modal.Content>
      )}
      {user && !user.active && (
        <Modal.Content>{dict.modals.noAccess.description.actionNotAllowedReasonTwo}</Modal.Content>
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
  user: store.remoteData.user,
  modal: store.modal[ModalName.NoAccessModal],
}))(NoAccessModal)
