import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Modal } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { Direction, ModalName, TStore } from 'utils/index'
import { storeNewQuestionData, toggleModal } from 'client/store/actions/index'
import { AnswerQuestionForm } from 'client/components/index'

type TProps = {
  questions: { data: IQuestion[] }
  newQuestion: IQuestion
  questionModal: { questionId: string; open: boolean }
}

const QuestionModal = ({ questions, newQuestion, questionModal }: TProps) => {
  //
  const dispatch = useDispatch()
  const [currentData, setCurrentData] = useState<{ question: IQuestion; no: number }>(null)

  const onClose = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
    dispatch(storeNewQuestionData(null))
  }

  const onNavigate = (direction: Direction) => {
    const currentIndex = questions.data.findIndex(q => q._id === questionModal.questionId)
    const newIndex =
      direction === Direction.Prev
        ? currentIndex > 0
          ? currentIndex - 1
          : questions.data.length - 1
        : currentIndex < questions.data.length - 1
        ? currentIndex + 1
        : 0
    dispatch(toggleModal(ModalName.QuestionModal, true, questions.data[newIndex]._id))
  }

  useEffect(() => {
    if (newQuestion && newQuestion._id === questionModal.questionId) {
      setCurrentData({ question: newQuestion, no: null })
    } else if (questions.data.length > 0) {
      questions.data.find((item, i) => {
        const result = item._id === questionModal.questionId
        if (result) setCurrentData({ question: item, no: i + 1 })
        return result
      })
    }
  }, [questionModal, questions, newQuestion])

  if (!currentData || !questionModal.questionId) return null

  return (
    <Modal open={questionModal.open} size="tiny" centered={false} onClose={onClose}>
      <Modal.Content>
        <AnswerQuestionForm
          no={currentData.no}
          inputData={currentData.question}
          onNavigate={onNavigate}
        />
      </Modal.Content>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  questionModal: store.modal[ModalName.QuestionModal],
  questions: store.remoteData.questions,
  newQuestion: store.remoteData.newQuestion,
}))(QuestionModal)
