import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { Form, Button, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { ModalName, State } from 'client/utils'
import { useSnackBar } from 'client/hooks'
import { useTerminateQuestion, useGetQuestion } from 'client/api'
import { toggleModal } from 'client/store/actions'

const TerminateQuestionModal = () => {
  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()

  const isTerminateQuestionModalOpen = useSelector(
    (state: State) => state.modal.TERMINATE_QUESTION_MODAL
  ).open

  const questionId = useSelector((state: State) => state.modal.QUESTION_MODAL.questionId)

  const { refetch: refetchQuestion } = useGetQuestion({ questionId })

  const { mutateAsync: terminateQuestion, isLoading: isTerminating } =
    useTerminateQuestion({
      onSuccess: data => {
        refetchQuestion()
        dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      onError: err => {
        dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
        if (err?.msg) {
          displaySnackBar(err.msg)
        }
      },
    })

  return useMemo(() => {
    if (!isTerminateQuestionModalOpen) return null

    const onTerminate = () => {
      terminateQuestion({
        questionId,
      })
    }

    const onCloseClick = () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
      }
    }

    return (
      <Modal
        size="tiny"
        open={isTerminateQuestionModalOpen}
        onClose={onCloseClick}
        centered={true}
      >
        <Modal.Header>
          <Icon name="stop circle outline" color="orange" style={{ marginRight: 10 }} />
          {t('app.modals.terminateQuestion.header')}
        </Modal.Header>
        <Modal.Content>
          {t('app.modals.terminateQuestion.description')}
          {isTerminating && (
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
              disabled={isTerminating}
              content={t('common.buttons.cancel')}
              onClick={onCloseClick}
            />
            <Button
              disabled={isTerminating}
              content={t('common.buttons.terminate')}
              onClick={onTerminate}
              color="orange"
            />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    )
  }, [
    isTerminateQuestionModalOpen,
    questionId,
    isTerminating,
    terminateQuestion,
    dispatch,
    t,
    queryClient,
  ])
}

export default TerminateQuestionModal
