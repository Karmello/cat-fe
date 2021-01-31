import React, { useState } from 'react'

import { IUser } from 'shared/utils/index'
import { createQuestionRequest } from 'client/http/index'

import Views from './Views'

type TProps = {
  userData: IUser
  minNumOfAnswers: number
  maxNumOfAnswers: number
  disableSubmit?: boolean
}

export const CreateQuestionForm = (props: TProps) => {
  //
  const { minNumOfAnswers, maxNumOfAnswers } = props

  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(minNumOfAnswers)

  const onAddAnswer = () => {
    if (currentNumOfAnswers < maxNumOfAnswers) setCurrentNumOfAnswers(currentNumOfAnswers + 1)
  }

  const onRemoveAnswer = () => {
    if (currentNumOfAnswers > minNumOfAnswers) setCurrentNumOfAnswers(currentNumOfAnswers - 1)
  }

  const onPreview = () => {
    setCurrentViewNum(2)
    window.scrollTo(0, 0)
  }
  const onGoBack = () => {
    setCurrentViewNum(1)
    window.scrollTo(0, 0)
  }

  const onSubmit = (values, { resetForm }) =>
    createQuestionRequest(values)
      .then(() => {
        setCurrentViewNum(1)
        if (resetForm) resetForm({ values: '' })
      })
      .catch(() => {
        setCurrentViewNum(1)
        if (resetForm) resetForm({ values: '' })
      })

  return (
    <Views
      onPreview={onPreview}
      onGoBack={onGoBack}
      onSubmit={onSubmit}
      onAddAnswer={onAddAnswer}
      onRemoveAnswer={onRemoveAnswer}
      currentViewNum={currentViewNum}
      currentNumOfAnswers={currentNumOfAnswers}
    />
  )
}

export default CreateQuestionForm
