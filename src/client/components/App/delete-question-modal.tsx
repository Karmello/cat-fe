import { useState, useMemo, useCallback, CSSProperties } from 'react'
import { useDispatch } from 'react-redux'
import { Form, Button, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import { ModalName } from 'client/utils'
import { useStoreData } from 'client/hooks'
import { deleteQuestionRequest } from 'client/http'
import { toggleModal } from 'client/store/actions'
import dict from 'client/dictionary'

const modalStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
} as CSSProperties

const DeleteQuestionModal = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const dispatch = useDispatch()

  const {
    modal: {
      [ModalName.DeleteQuestionModal]: { open },
    },
    api: { question },
  } = useStoreData()

  const onReqEnd = useCallback(() => {
    setIsLoading(false)
  }, [])

  const onDelete = useCallback(() => {
    setIsLoading(true)
    deleteQuestionRequest(question._id.toString()).then(onReqEnd, onReqEnd)
  }, [question])

  const onCloseClick = useCallback(() => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }, [])

  return useMemo(() => {
    if (!open) return null

    return (
      <Modal
        size="mini"
        open={open}
        onClose={onCloseClick}
        centered={true}
        style={modalStyle}
      >
        <Modal.Header>
          <Icon name="remove" color="red" style={{ marginRight: 10 }} />
          {dict.modals.deleteQuestion.header}
        </Modal.Header>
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
            <Button
              disabled={isLoading}
              content={dict.modals.buttons.cancel}
              onClick={onCloseClick}
            />
            <Button
              disabled={isLoading}
              content={dict.modals.buttons.delete}
              onClick={onDelete}
              color="red"
            />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    )
  }, [open, isLoading])
}

export default DeleteQuestionModal
