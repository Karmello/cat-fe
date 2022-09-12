import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { Modal } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { Question } from 'client/components'
import { useSnackBar } from 'client/hooks'
import { useGetQuestion } from 'client/api'

const QuestionModal = () => {
  const [modalSize, setModalSize] = useState<'tiny' | 'large'>('tiny')
  const modal = useSelector((state: State) => state.modal)

  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { displaySnackBar } = useSnackBar()

  const questionModal = modal[ModalName.QuestionModal]
  const deleteQuestionModal = modal[ModalName.DeleteQuestionModal]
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

  useEffect(() => {
    if (!isFetchingQuestion && data) {
      if (isEmpty(data.data[0].voting)) {
        setModalSize('tiny')
      } else {
        setModalSize('large')
      }
    }
  }, [isFetchingQuestion, data])

  if (!questionModal.questionId) {
    return null
  }

  return (
    <Modal
      open={
        questionModal.open &&
        !deleteQuestionModal.open &&
        !reportQuestionModal.open &&
        !noAccessModal.open
      }
      centered={true}
      size={modalSize}
      onClose={onClose}
      style={{ height: '100%', overflowY: 'scroll' }}
    >
      <Modal.Content>
        <Question
          data={data?.data[0]}
          isMakingRequest={isLoadingQuestion || isFetchingQuestion}
          setModalSize={setModalSize}
        />
      </Modal.Content>
    </Modal>
  )
}

export default QuestionModal
