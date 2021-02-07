import React, { useState } from 'react'

import { IUser } from 'shared/utils/index'
import { createQuestionRequest } from 'client/http/index'

import Views from './Views'

type TProps = {
  userData: IUser
  minNumOfAnswers: number
  disableSubmit?: boolean
}

export const CreateQuestionForm = (props: TProps) => {
  //
  const { minNumOfAnswers } = props

  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(minNumOfAnswers)

  const onChangeNumOfAnswers = (newNumOfAnswers: number) => {
    setCurrentNumOfAnswers(newNumOfAnswers)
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
    createQuestionRequest({ ...values, answers: values.answers.filter(({ text }) => text) })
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
      onChangeNumOfAnswers={onChangeNumOfAnswers}
      currentViewNum={currentViewNum}
      currentNumOfAnswers={currentNumOfAnswers}
    />
  )
}

export default CreateQuestionForm
