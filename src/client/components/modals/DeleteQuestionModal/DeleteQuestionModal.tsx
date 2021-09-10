import React from 'react'
import { connect } from 'react-redux'
import { Form, Button, Header, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import { TStore, ModalName, TModal } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  modal: TModal
  makingRequest: boolean
  onModalClose: () => void
  onModalCancelClick: () => void
  onConfirmClick: () => void
}

const DeleteQuestionModal = (props: TProps) => {
  //
  if (!props.modal.open) return null

  const onClose = () => {
    props.onModalCancelClick()
    props.onModalClose()
  }

  return (
    <Modal size="mini" open={props.modal.open} onClose={onClose}>
      <Header
        icon={<Icon name="remove circle" color="red" />}
        content={dict.modals.deleteQuestion.header}
      />
      <Modal.Content>
        {dict.modals.deleteQuestion.description}
        {props.makingRequest && (
          <Segment basic padded>
            <Divider hidden />
            <Form loading={true}>
              <Loader />
            </Form>
          </Segment>
        )}
      </Modal.Content>
      <Modal.Actions>
        <Button.Group>
          <Button
            disabled={props.makingRequest}
            content={dict.modals.buttons.cancel}
            onClick={props.onModalCancelClick}
          />
          <Button
            disabled={props.makingRequest}
            content={dict.modals.buttons.delete}
            onClick={props.onConfirmClick}
            color="red"
          />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  modal: store.modal[ModalName.DeleteQuestionModal],
}))(DeleteQuestionModal)
