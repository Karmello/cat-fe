import React from 'react'
import { useDispatch } from 'react-redux'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, TAnswerQuestionFormValues } from 'utils/index'
import { updateQuestionRequest } from 'client/http/index'

import {
  toggleNoAccessModal,
  setAppModalQuestionId,
  storeUpdatedQuestion,
} from 'client/store/actions'

import View from './View'

type TProps = {
  appModalQuestionId: string
  remoteData: TRemoteData
}

const AnswerQuestionForm = ({ appModalQuestionId, remoteData }: TProps) => {
  //
  const dispatch = useDispatch()

  if (!appModalQuestionId) return null

  const onClose = () => dispatch(setAppModalQuestionId(null))

  const { user, freshQuestion, questions } = remoteData

  const onSubmit = (values: TAnswerQuestionFormValues) => {
    if (!user) return dispatch(toggleNoAccessModal(true))
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return updateQuestionRequest(inputData, values).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
    })
  }

  let inputData: IQuestion

  if (freshQuestion && freshQuestion._id === appModalQuestionId) {
    inputData = freshQuestion
  } else if (questions.data.length > 0) {
    inputData = questions.data.find(item => item._id === appModalQuestionId)
  }

  if (!inputData) return null

  // const didVote = inputData.answers.some(answer => answer.votesInfo.didVote)

  return (
    <View
      appModalQuestionId={appModalQuestionId}
      inputData={inputData}
      onSubmit={onSubmit}
      closeAppModal={onClose}
    />
  )
}

export default AnswerQuestionForm
