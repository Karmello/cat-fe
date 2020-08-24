import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { AxiosResponse } from 'axios'

import { IQuestion, IUser, MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'shared/utils/index'
import { setAppModalQuestionId, toggleNoAccessModal } from 'client/store/actions'
import { createQuestionRequest } from 'client/http'

import View from './View'

type TProps = {
  userData: IUser
}

export const CreateQuestionPage = (props: TProps) => {
  //
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(MIN_NUM_OF_ANSWERS)
  const [currentPreviewAnswers, setCurrentPreviewAnswers] = useState<number[]>([])

  const dispatch = useDispatch()
  const { userData } = props

  const onAddAnswer = () => {
    if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers + 1)
  }

  const onRemoveAnswer = () => {
    if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers - 1)
  }

  const onPreview = () => setCurrentViewNum(2)
  const onGoBack = () => setCurrentViewNum(1)

  const onSubmit = (values, { resetForm }) => {
    if (!userData) return dispatch(toggleNoAccessModal(true))
    return createQuestionRequest(values).then((res: AxiosResponse<IQuestion>) => {
      setCurrentViewNum(1)
      // resetForm({ values: '' })
      dispatch(setAppModalQuestionId(res.data._id))
    })
  }

  return (
    <View
      onPreview={onPreview}
      onGoBack={onGoBack}
      onSubmit={onSubmit}
      onAddAnswer={onAddAnswer}
      onRemoveAnswer={onRemoveAnswer}
      currentViewNum={currentViewNum}
      currentNumOfAnswers={currentNumOfAnswers}
      currentPreviewAnswers={currentPreviewAnswers}
      setCurrentPreviewAnswers={setCurrentPreviewAnswers}
    />
  )
}

export default CreateQuestionPage
