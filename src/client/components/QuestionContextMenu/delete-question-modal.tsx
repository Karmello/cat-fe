import React, { useState } from 'react'
import { Form, Button, Header, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import { ModalName } from 'utils/index'
import { useStoreData, useCurrentQuestionContext } from 'client/hooks'
import { deleteQuestionRequest } from 'client/http'
import dict from 'dictionary/index'

const DeleteQuestionModal = () => {
  //
  const { onCloseClick } = useCurrentQuestionContext()
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const {
    modal: {
      [ModalName.DeleteQuestionModal]: { open },
    },
    remoteData: { question },
  } = useStoreData()

  if (!open) return null

  const onReqEnd = () => {
    setIsLoading(false)
  }

  const onDelete = () => {
    setIsLoading(true)
    deleteQuestionRequest(question._id.toString()).then(onReqEnd, onReqEnd)
  }

  return (
    <Modal size="mini" open={open} onClose={onCloseClick}>
      <Header icon={<Icon name="remove" color="red" />} content={dict.modals.deleteQuestion.header} />
      <Modal.Content>
        {dict.modals.deleteQuestion.description}
        {isLoading && (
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
          <Button disabled={isLoading} content={dict.modals.buttons.cancel} onClick={onCloseClick} />
          <Button disabled={isLoading} content={dict.modals.buttons.delete} onClick={onDelete} color="red" />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default DeleteQuestionModal
