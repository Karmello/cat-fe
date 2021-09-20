import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Modal, Form } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { Direction, ModalName, PageKey, TStore, AccountStatus } from 'utils/index'
import { storeNewQuestionData, toggleModal } from 'client/store/actions/index'
import { AnswerQuestionForm } from 'client/components/index'
import { readQuestionRequest } from 'client/http/index'

type TProps = {
  questionModal: { questionId: string; open: boolean }
  currentPageKey: PageKey
  currentAccountStatus: AccountStatus
  newQuestion: IQuestion
  questions: { data: IQuestion[] }
  topQuestions: { data: IQuestion[] }
}

const QuestionModal = ({
  questionModal,
  currentPageKey,
  currentAccountStatus,
  newQuestion,
  questions,
  topQuestions,
}: TProps) => {
  //
  const dispatch = useDispatch()
  const [currentData, setCurrentData] = useState<{ question: IQuestion }>(null)
  const [isFetchingVoting, setFetchingVoting] = useState<boolean>(false)

  useEffect(() => {
    if (questionModal.questionId) {
      if (currentPageKey === PageKey.CreateQuestionPage) {
        if (newQuestion && newQuestion._id === questionModal.questionId) {
          setCurrentData({ question: newQuestion })
        }
      } else if (currentPageKey === PageKey.BrowseQuestionsPage) {
        if (questions.data.length > 0) {
          questions.data.find(item => {
            const result = item._id === questionModal.questionId
            if (result) setCurrentData({ question: item })
            return result
          })
        }
      } else if (currentPageKey === PageKey.HomePage) {
        if (topQuestions.data.length > 0) {
          topQuestions.data.find(item => {
            const result = item._id === questionModal.questionId
            if (result) setCurrentData({ question: item })
            return result
          })
        }
      }
    }
    return () => setCurrentData(null)
  }, [questionModal, questions, topQuestions, newQuestion])

  const onFetchingVotingEnd = () => setFetchingVoting(false)

  useEffect(() => {
    if (currentAccountStatus !== AccountStatus.UNKNOWN && currentData && currentData.question) {
      setFetchingVoting(true)
      readQuestionRequest(currentData.question._id, true).then(
        onFetchingVotingEnd,
        onFetchingVotingEnd
      )
    }
  }, [currentData?.question._id])

  const onDropdownRefreshClick = () => {
    setFetchingVoting(true)
    readQuestionRequest(currentData.question._id, true).then(
      onFetchingVotingEnd,
      onFetchingVotingEnd
    )
  }

  const onClose = () => {
    if (!isFetchingVoting) {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
      dispatch(storeNewQuestionData(null))
    }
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

  if (!currentData || !questionModal.questionId) return null

  return (
    <Modal open={questionModal.open} centered={true} onClose={onClose}>
      <Modal.Content>
        <Form loading={isFetchingVoting}>
          <AnswerQuestionForm
            inputData={currentData.question}
            onNavigate={onNavigate}
            onModalClose={onClose}
            onRefreshClick={onDropdownRefreshClick}
            isFetchingVoting={isFetchingVoting}
          />
        </Form>
      </Modal.Content>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  questionModal: store.modal[ModalName.QuestionModal],
  currentPageKey: store.app.currentPageKey,
  currentAccountStatus: store.app.currentAccountStatus,
  newQuestion: store.remoteData.newQuestion,
  questions: store.remoteData.questions,
  topQuestions: store.remoteData.topQuestions,
}))(QuestionModal)
