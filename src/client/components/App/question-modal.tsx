import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Modal } from 'semantic-ui-react'

import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { Question } from 'client/components'
import { useStoreData } from 'client/hooks'
import { isAccountConfirmed } from 'client/hooks/useStoreData'
import { useGetQuestion } from 'client/api'
import { getQueryClient } from 'client/setup/render'

const QuestionModal = () => {
  const queryClient = getQueryClient()
  const { modal } = useStoreData()

  const questionModal = modal[ModalName.QuestionModal]
  const deleteQuestionModal = modal[ModalName.DeleteQuestionModal]
  const reportQuestionModal = modal[ModalName.ReportQuestionModal]

  const dispatch = useDispatch()
  const question = useGetQuestion()

  useEffect(() => {
    if (questionModal.questionId && isAccountConfirmed()) {
      question.refetch()
    }
  }, [questionModal.questionId])

  const onClose = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    }
  }

  return useMemo(() => {
    if (!questionModal.questionId) return null
    return (
      <Modal
        open={
          questionModal.open && !deleteQuestionModal.open && !reportQuestionModal.open
        }
        centered={true}
        onClose={onClose}
        style={{ height: 'calc(92vh)', overflowY: 'scroll' }}
      >
        <Modal.Content>
          <Question />
        </Modal.Content>
      </Modal>
    )
  }, [questionModal.questionId, deleteQuestionModal.open, reportQuestionModal.open])
}

export default QuestionModal
