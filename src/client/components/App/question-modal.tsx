import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Modal } from 'semantic-ui-react'

import { ModalName, PageKey } from 'client/utils'
import { storeQuestionData, toggleModal } from 'client/store/actions'
import { canUserFetchQuestionDetails } from 'client/hooks/useStoreData'
import { Question } from 'client/components'

import {
  useStoreData,
  useGetQuestion,
  useGetQuestions,
  useGetTopQuestions,
} from 'client/hooks'

const QuestionModal = () => {
  const {
    app: { currentPageKey },
    modal,
  } = useStoreData()

  const questionModal = modal[ModalName.QuestionModal]
  const deleteQuestionModal = modal[ModalName.DeleteQuestionModal]
  const reportQuestionModal = modal[ModalName.ReportQuestionModal]

  const dispatch = useDispatch()
  const question = useGetQuestion()
  const questions = useGetQuestions()
  const topQuestions = useGetTopQuestions()

  useEffect(() => {
    if (questionModal.questionId && canUserFetchQuestionDetails()) {
      question.refetch()
    }
  }, [questionModal.questionId])

  useEffect(() => {
    if (!questionModal.questionId) {
      setTimeout(() => {
        if (currentPageKey === PageKey.HomePage) {
          topQuestions.refetch()
        } else if (currentPageKey === PageKey.BrowseQuestionsPage) {
          questions.refetch()
        }
      }, 100)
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
