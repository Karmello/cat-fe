import React from 'react'
import { useDispatch } from 'react-redux'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, TAnswerQuestionFormValues } from 'utils/index'
import { updateQuestionRequest } from 'client/http/index'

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

const AnswerQuestionForm = ({ currentQuestionId, remoteData }: TProps) => {
  //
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

  let inputData: IQuestion

  if (freshQuestion && freshQuestion._id === currentQuestionId) {
    inputData = freshQuestion
  } else if (questions.data.length > 0) {
    inputData = questions.data.find(item => item._id === currentQuestionId)
  }

  if (!inputData) return null

  // const didVote = inputData.answers.some(answer => answer.votesInfo.didVote)

  return (
    <View
      currentQuestionId={currentQuestionId}
      inputData={inputData}
      onSubmit={onSubmit}
      closeAppModal={onClose}
    />
  )
}

export default AnswerQuestionForm
