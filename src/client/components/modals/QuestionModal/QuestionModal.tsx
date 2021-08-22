import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Modal, Form } from 'semantic-ui-react'

import { IQuestion, Filter } from 'shared/utils/index'
import { AccountStatus } from 'utils/index'
import { storeNewQuestionData, toggleModal } from 'client/store/actions/index'
import { AnswerQuestionForm } from 'client/components/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'
import { readQuestionRequest } from 'client/http/index'

import {
  Direction,
  ModalName,
  FormName,
  PageKey,
  TStore,
  TBrowseQuestionsFormValues,
} from 'utils/index'

type TProps = {
  currentAccountStatus: AccountStatus
  currentPageKey: PageKey
  browseQuestionsForm: TBrowseQuestionsFormValues
  questions: { data: IQuestion[] }
  newQuestion: IQuestion
  questionModal: { questionId: string; open: boolean }
}

const QuestionModal = ({
  currentAccountStatus,
  currentPageKey,
  browseQuestionsForm,
  questions,
  newQuestion,
  questionModal,
}: TProps) => {
  //
  const dispatch = useDispatch()
  const [currentData, setCurrentData] = useState<{ question: IQuestion }>(null)
  const [isFetchingVoting, setFetchingVoting] = useState<boolean>(false)

  const onClose = () => {
    if (!isFetchingVoting) {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
      dispatch(storeNewQuestionData(null))

      // refreshing list
      if (
        currentPageKey === PageKey.BrowseQuestionsPage &&
        browseQuestionsForm.filter === Filter.NotAnswered &&
        questions.data.some(q => q.voting)
      ) {
        submitBrowseQuestionsForm()
      }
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

  useEffect(() => {
    if (newQuestion && newQuestion._id === questionModal.questionId) {
      setCurrentData({ question: newQuestion })
    } else if (questions.data.length > 0) {
      questions.data.find((item, i) => {
        const result = item._id === questionModal.questionId
        if (result) setCurrentData({ question: item })
        return result
      })
    }
    return () => setCurrentData(null)
  }, [questionModal, questions, newQuestion])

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

  if (!currentData || !questionModal.questionId) return null

  return (
    <Modal open={questionModal.open} centered={true} onClose={onClose}>
      <Modal.Content>
        <Form loading={isFetchingVoting}>
          <AnswerQuestionForm
            inputData={currentData.question}
            onNavigate={onNavigate}
            onModalClose={onClose}
            isFetchingVoting={isFetchingVoting}
          />
        </Form>
      </Modal.Content>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  currentPageKey: store.app.currentPageKey,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
  questionModal: store.modal[ModalName.QuestionModal],
  questions: store.remoteData.questions,
  newQuestion: store.remoteData.newQuestion,
}))(QuestionModal)
