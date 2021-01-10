import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { AxiosResponse } from 'axios'

import { IQuestion, IUser } from 'shared/utils/index'
import { ModalName } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import { createQuestionRequest } from 'client/http/index'

import Views from './Views'

type TProps = {
  userData: IUser
  minNumOfAnswers: number
  maxNumOfAnswers: number
}

export const CreateQuestionForm = (props: TProps) => {
  //
  const { userData, minNumOfAnswers, maxNumOfAnswers } = props

  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(minNumOfAnswers)
  const [currentPreviewAnswers, setCurrentPreviewAnswers] = useState<number[]>([])

  const dispatch = useDispatch()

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

  const onSubmit = (values, { resetForm }) => {
    if (!userData || !userData.active) return dispatch(toggleModal(ModalName.NoAccessModal, true))
    return createQuestionRequest(values).then((res: AxiosResponse<IQuestion>) => {
      setCurrentViewNum(1)
      resetForm({ values: '' })
      dispatch(toggleModal(ModalName.QuestionModal, true, res.data._id))
    })
  }

  return (
    <Views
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

export default CreateQuestionForm
