import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Modal, Form } from 'semantic-ui-react'

import { IQuestion, AccountStatus, READ_QUESTIONS_MAX } from 'shared/utils/index'
import { Direction, ModalName, TStore } from 'utils/index'
import { storeQuestionData, toggleModal } from 'client/store/actions/index'
import { AnswerQuestionForm } from 'client/components/index'
import { readQuestionRequest } from 'client/http/index'

type TProps = {
  questionModal: { open: boolean; questionId: string; questionNo: number }
  currentAccountStatus: AccountStatus
  question: IQuestion
  questions: { data: IQuestion[] }
}

const QuestionModal = ({ questionModal, currentAccountStatus, question, questions }: TProps) => {
  //
  const dispatch = useDispatch()
  const [isFetchingVoting, setFetchingVoting] = useState<boolean>(false)

  const onFetchingVotingEnd = () => setFetchingVoting(false)

  useEffect(() => {
    if (questionModal.questionId && currentAccountStatus !== AccountStatus.UNKNOWN) {
      setFetchingVoting(true)
      readQuestionRequest(questionModal.questionId).then(onFetchingVotingEnd, onFetchingVotingEnd)
    }
  }, [questionModal.questionId])

  const onDropdownRefreshClick = () => {
    setFetchingVoting(true)
    readQuestionRequest(questionModal.questionId).then(onFetchingVotingEnd, onFetchingVotingEnd)
  }

  const onClose = () => {
    if (!isFetchingVoting) {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
      dispatch(storeQuestionData(null))
    }
  }

  const onNavigate = (direction: Direction) => {
    //
    const currentIndex = questions.data.findIndex(q => q._id === questionModal.questionId)

    let newIndex, newNo

    if (direction === Direction.Prev) {
      if (currentIndex > 0) {
        newIndex = currentIndex - 1
        newNo = questionModal.questionNo - 1
      } else {
        newIndex = questions.data.length - 1
        newNo = questionModal.questionNo + questions.data.length - 1
      }
    } else {
      if (currentIndex < questions.data.length - 1) {
        newIndex = currentIndex + 1
        newNo = questionModal.questionNo + 1
      } else {
        newIndex = 0
        newNo = questionModal.questionNo - questions.data.length + 1
      }
    }

    dispatch(toggleModal(ModalName.QuestionModal, true, questions.data[newIndex]._id.toString(), newNo))
  }

  if (!questionModal.questionId) return null

  const inputData = questions.data.find(q => q._id === questionModal.questionId) || question

  return (
    <Modal open={questionModal.open} centered={true} onClose={onClose}>
      <Modal.Content>
        <Form loading={isFetchingVoting}>
          {inputData && (
            <AnswerQuestionForm
              no={questionModal.questionNo}
              inputData={{ ...inputData, ...question }}
              onNavigate={onNavigate}
              onModalClose={onClose}
              onRefreshClick={onDropdownRefreshClick}
              isFetchingVoting={isFetchingVoting}
            />
          )}
        </Form>
      </Modal.Content>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  questionModal: store.modal[ModalName.QuestionModal],
  currentAccountStatus: store.app.currentAccountStatus,
  question: store.remoteData.question,
  questions: store.remoteData.questions,
}))(QuestionModal)
