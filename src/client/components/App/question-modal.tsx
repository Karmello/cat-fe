import { useEffect, useState, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Modal } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { Question } from 'client/components'
import { useStoreData, useSnackBar } from 'client/hooks'
import { useGetQuestion } from 'client/api'
import { getQueryClient } from 'client/setup/render'

const QuestionModal = () => {
  const [modalSize, setModalSize] = useState<'tiny' | 'large'>('tiny')

  const queryClient = getQueryClient()
  const { modal } = useStoreData()
  const dispatch = useDispatch()
  const { displaySnackBar } = useSnackBar()

  const questionModal = modal[ModalName.QuestionModal]
  const deleteQuestionModal = modal[ModalName.DeleteQuestionModal]
  const reportQuestionModal = modal[ModalName.ReportQuestionModal]
  const noAccessModal = modal[ModalName.NoAccessModal]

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
  }, [questionModal.questionId])

  useEffect(() => {
    if (!isFetchingQuestion && data) {
      if (isEmpty(data.data[0].voting)) {
        setModalSize('tiny')
      } else {
        setModalSize('large')
      }
    }
  }, [isFetchingQuestion])

  const onClose = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    }
  }

  return useMemo(() => {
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
        style={{ height: 'calc(100vh)', overflowY: 'scroll' }}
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
  }, [
    modalSize,
    questionModal.questionId,
    deleteQuestionModal.open,
    reportQuestionModal.open,
    noAccessModal.open,
    isLoadingQuestion,
    isFetchingQuestion,
  ])
}

export default QuestionModal
