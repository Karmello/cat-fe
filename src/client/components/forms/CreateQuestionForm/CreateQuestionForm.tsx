import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import { MIN_NUM_OF_ANSWERS, AppError } from 'shared/utils/index'
import { AppSnackBarType } from 'utils/index'
import { createQuestionRequest } from 'client/http/index'
import { toggleSnackBar } from 'client/store/actions/index'
import dict from 'dictionary/index'

import CreateQuestionFormView from './CreateQuestionFormView'

export const CreateQuestionForm = () => {
  //
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(MIN_NUM_OF_ANSWERS)

  const dispatch = useDispatch()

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
      .catch(err => {
        if (err !== AppError.IllegalAction) {
          resetForm({ values: '' })
          setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
          setCurrentViewNum(1)
          dispatch(toggleSnackBar(AppSnackBarType.Error, dict.createQuestionPage.error))
        }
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
