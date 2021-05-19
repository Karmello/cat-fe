import React, { useState } from 'react'

import { MIN_NUM_OF_ANSWERS } from 'shared/utils/index'
import { createQuestionRequest } from 'client/http/index'

import CreateQuestionFormView from './CreateQuestionFormView'

export const CreateQuestionForm = () => {
  //
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(MIN_NUM_OF_ANSWERS)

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
    createQuestionRequest({
      ...values,
      answers: values.answers.filter(({ text }) => text).map(item => item.text),
    })
      .then(() => {
        resetForm({ values: '' })
        setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
        setCurrentViewNum(1)
      })
      .catch(() => {
        resetForm({ values: '' })
        setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
        setCurrentViewNum(1)
      })

  return (
    <CreateQuestionFormView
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
