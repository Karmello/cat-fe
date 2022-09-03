import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Form, Button, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { ModalName } from 'client/utils'
import { useStoreData, useSnackBar } from 'client/hooks'
import { useDeleteQuestion } from 'client/api'
import { toggleModal } from 'client/store/actions'
import { getQueryClient } from 'client/setup/render'

const DeleteQuestionModal = () => {
  const queryClient = getQueryClient()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()

  const {
    modal: {
      [ModalName.DeleteQuestionModal]: { open },
      [ModalName.QuestionModal]: { questionId },
    },
  } = useStoreData()

  const { mutateAsync: deleteQuestion, isLoading: isDeleting } = useDeleteQuestion({
    onSuccess: data => {
      dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const onDelete = () => {
    deleteQuestion({
      questionId,
    })
  }

  const onCloseClick = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    }
  }

  return useMemo(() => {
    if (!open) return null

    return (
      <Modal size="tiny" open={open} onClose={onCloseClick} centered={true}>
        <Modal.Header>
          <Icon name="remove" color="red" style={{ marginRight: 10 }} />
          {t('app.modals.deleteQuestion.header')}
        </Modal.Header>
        <Modal.Content>
          {t('app.modals.deleteQuestion.description')}
          {isDeleting && (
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
              disabled={isDeleting}
              content={t('common.buttons.cancel')}
              onClick={onCloseClick}
            />
            <Button
              disabled={isDeleting}
              content={t('common.buttons.delete')}
              onClick={onDelete}
              color="red"
            />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    )
  }, [open, isDeleting])
}

export default DeleteQuestionModal
