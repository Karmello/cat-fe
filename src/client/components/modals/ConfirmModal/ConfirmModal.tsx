import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Modal, Header, Button, Icon, Segment, Form, Loader } from 'semantic-ui-react'

import { ModalName, TStore, AppSnackBarType } from 'utils/index'
import { toggleModal, toggleSnackBar } from 'client/store/actions/index'
import dict from 'dictionary/index'

type TProps = {
  modal: any
  header?: string
  snackBarMsg?: string
  onProceedRequest: () => Promise<any>
  children: (showModal: () => void) => void
}

const ConfirmModal = ({ modal, header, snackBarMsg, onProceedRequest, children }: TProps) => {
  //
  const dispatch = useDispatch()
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  const showModal = () => dispatch(toggleModal(ModalName.ConfirmModal, true))
  const hideModal = () => !makingRequest && dispatch(toggleModal(ModalName.ConfirmModal, false))
  const onRequestDone = () => {
    setMakingRequest(false)
    hideModal()
    if (snackBarMsg) dispatch(toggleSnackBar(AppSnackBarType.Info, snackBarMsg))
  }

  const onProceedClick = () => {
    setMakingRequest(true)
    onProceedRequest().then(onRequestDone).catch(onRequestDone)
  }

  children(showModal)

  return (
    <Modal size="tiny" open={modal.open} onClose={hideModal}>
      <Header icon={<Icon name="warning sign" color="red" />} content={header || ''} />
      <Modal.Content>
        {makingRequest ? (
          <Segment basic padded>
            <Form loading={true}>
              <Loader />
            </Form>
          </Segment>
        ) : (
          dict.modals.confirm.content
        )}
      </Modal.Content>
      <Modal.Actions>
        <Button.Group>
          <Button
            content={dict.modals.buttons.cancel}
            onClick={hideModal}
            disabled={makingRequest}
          />
          <Button
            content={dict.modals.buttons.proceed}
            onClick={onProceedClick}
            disabled={makingRequest}
            color="red"
          />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  modal: store.modal[ModalName.ConfirmModal],
}))(ConfirmModal)
