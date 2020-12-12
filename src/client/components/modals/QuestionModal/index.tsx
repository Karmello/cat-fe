import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, TAnswerQuestionFormValues, Direction, PageKey } from 'utils/index'
import { updateQuestionRequest, deleteQuestionRequest } from 'client/http/index'

import {
  toggleNoAccessModal,
  setCurrentQuestionId,
  storeUpdatedQuestion,
} from 'client/store/actions'

import View from './View'

type TProps = {
  currentPageKey: PageKey
  currentQuestionId: string
  remoteData: TRemoteData
}

const QuestionModal = ({ currentPageKey, currentQuestionId, remoteData }: TProps) => {
  //
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [isDeleting, setIsDeleting] = useState<boolean>(false)
  const dispatch = useDispatch()

  if (!currentQuestionId) return null

  const onClose = () => dispatch(setCurrentQuestionId(null))

  const { user, newQuestion, questions } = remoteData

  const onSubmit = (values: TAnswerQuestionFormValues) => {
    if (!user || !user.active) return dispatch(toggleNoAccessModal(true))
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return updateQuestionRequest(inputData, values).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
    })
  }

  const onDelete = (id: string) => {
    setIsDeleting(true)
    return deleteQuestionRequest(id).then(() => {
      setIsDeleting(false)
      setShowDeleteModal(false)
      dispatch(setCurrentQuestionId(null))
      const hiddenSearchQuestionsButton = document.getElementById('hiddenSearchQuestionsButton')
      if (hiddenSearchQuestionsButton) hiddenSearchQuestionsButton.click()
    })
  }

  const onNavigate = (direction: Direction) => {
    const currentIndex = remoteData.questions.data.findIndex(q => q._id === currentQuestionId)
    const newIndex =
      direction === Direction.Prev
        ? currentIndex > 0
          ? currentIndex - 1
          : remoteData.questions.data.length - 1
        : currentIndex < remoteData.questions.data.length - 1
        ? currentIndex + 1
        : 0
    dispatch(setCurrentQuestionId(remoteData.questions.data[newIndex]._id))
  }

  let inputData: IQuestion
  let no

  if (newQuestion && newQuestion._id === currentQuestionId) {
    inputData = newQuestion
  } else if (questions.data.length > 0) {
    inputData = questions.data.find((item, i) => {
      const result = item._id === currentQuestionId
      if (result) no = i + 1
      return result
    })
  }

  if (!inputData) return null

  return (
    <View
      no={no}
      showQuickNavigation={
        remoteData.questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage
      }
      currentQuestionId={currentQuestionId}
      inputData={inputData}
      onSubmit={onSubmit}
      onDelete={onDelete}
      closeAppModal={onClose}
      deletable={remoteData.user && remoteData.user._id === inputData.userId}
      isDeleting={isDeleting}
      showDeleteModal={showDeleteModal}
      setShowDeleteModal={setShowDeleteModal}
      onNavigate={onNavigate}
    />
  )
}

export default QuestionModal
