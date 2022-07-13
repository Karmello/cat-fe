import React from 'react'
import { Form, Button, Header, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import { ModalName } from 'utils/index'
import { useStoreData } from 'client/hooks'
import dict from 'dictionary/index'

type TProps = {
  makingRequest: boolean
  onModalClose: () => void
  onModalCancelClick: () => void
  onConfirmClick: () => void
}

const DeleteQuestionModal = (props: TProps) => {
  //
  const {
    modal: {
      [ModalName.DeleteQuestionModal]: { open },
    },
  } = useStoreData()

  if (!open) return null

  const onClose = () => {
    props.onModalCancelClick()
    props.onModalClose()
  }

  return (
    <Modal size="mini" open={open} onClose={onClose}>
      <Header icon={<Icon name="remove" color="red" />} content={dict.modals.deleteQuestion.header} />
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

export default DeleteQuestionModal
