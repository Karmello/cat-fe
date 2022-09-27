import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { Modal } from 'semantic-ui-react'

import { ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { Question } from 'client/components'
import { useSnackBar } from 'client/hooks'
import { useGetQuestion } from 'client/api'

const QuestionModal = () => {
  const modal = useSelector((state: State) => state.modal)

  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { displaySnackBar } = useSnackBar()

  const questionModal = modal[ModalName.QuestionModal]
  const deleteQuestionModal = modal[ModalName.DeleteQuestionModal]
  const terminateQuestionModal = modal[ModalName.TerminateQuestionModal]
  const reportQuestionModal = modal[ModalName.ReportQuestionModal]
  const noAccessModal = modal[ModalName.NoAccessModal]

  const onClose = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    }
  }

  const {
    data,
    refetch,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({
    questionId: questionModal.questionId,
    onError: err => {
      onClose()
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    if (questionModal.questionId) {
      refetch()
    }
  }, [questionModal.questionId, refetch])

  if (!questionModal.questionId) {
    return null
  }

  return (
    <Modal
      open={
        questionModal.open &&
        !deleteQuestionModal.open &&
        !terminateQuestionModal.open &&
        !reportQuestionModal.open &&
        !noAccessModal.open
      }
      centered={true}
      size="large"
      onClose={onClose}
      style={{ height: '85vh', overflowY: 'scroll' }}
    >
      <Modal.Content>
        <Question
          data={data?.data[0]}
          isMakingRequest={isLoadingQuestion || isFetchingQuestion}
        />
      </Modal.Content>
    </Modal>
  )
}

export default QuestionModal
