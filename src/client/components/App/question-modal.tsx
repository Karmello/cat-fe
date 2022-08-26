import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Modal } from 'semantic-ui-react'

import { ModalName } from 'client/utils'
import { storeQuestionData, toggleModal } from 'client/store/actions'
import { canUserFetchQuestionDetails } from 'client/hooks/useStoreData'
import { Question } from 'client/components'
import { useStoreData, useGetQuestion } from 'client/hooks'

const QuestionModal = () => {
  const { modal } = useStoreData()

  const questionModal = modal[ModalName.QuestionModal]
  const deleteQuestionModal = modal[ModalName.DeleteQuestionModal]
  const reportQuestionModal = modal[ModalName.ReportQuestionModal]

  const dispatch = useDispatch()
  const question = useGetQuestion()

  useEffect(() => {
    if (questionModal.questionId && canUserFetchQuestionDetails()) {
      question.refetch()
    }
  }, [questionModal.questionId])

  const onClose = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
    dispatch(storeQuestionData(null))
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
