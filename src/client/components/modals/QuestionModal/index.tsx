import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, TAnswerQuestionFormValues } from 'utils/index'
import { updateQuestionRequest, deleteQuestionRequest } from 'client/http/index'

import {
  toggleNoAccessModal,
  setCurrentQuestionId,
  storeUpdatedQuestion,
} from 'client/store/actions'

import View from './View'

type TProps = {
  currentQuestionId: string
  remoteData: TRemoteData
}

const QuestionModal = ({ currentQuestionId, remoteData }: TProps) => {
  //
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const dispatch = useDispatch()

  if (!currentQuestionId) return null

  const onClose = () => dispatch(setCurrentQuestionId(null))

  const { user, freshQuestion, questions } = remoteData

  const onSubmit = (values: TAnswerQuestionFormValues) => {
    if (!user) return dispatch(toggleNoAccessModal(true))
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return updateQuestionRequest(inputData, values).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
    })
  }

  const onDelete = (id: string) => {
    return deleteQuestionRequest(id).then(res => {
      dispatch(setCurrentQuestionId(null))
      document.getElementById('hiddenSearchQuestionsButton').click()
    })
  }

  let inputData: IQuestion
  let no

  if (freshQuestion && freshQuestion._id === currentQuestionId) {
    inputData = freshQuestion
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
      currentQuestionId={currentQuestionId}
      inputData={inputData}
      onSubmit={onSubmit}
      onDelete={onDelete}
      closeAppModal={onClose}
      deletable={remoteData.user && remoteData.user._id === inputData.userId}
      showDeleteModal={showDeleteModal}
      setShowDeleteModal={setShowDeleteModal}
    />
  )
}

export default QuestionModal
