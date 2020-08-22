import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { AxiosResponse } from 'axios'

import { IQuestion, IUser, MIN_NUM_OF_ANSWERS } from 'shared/utils/index'
import { TStore } from 'utils/index'

import { setAppModalQuestionId, toggleLoading, toggleNoAccessModal } from 'client/store/actions'
import { CreateQuestionForm } from 'client/components/index'
import { createQuestionRequest } from 'client/http'

import initialValues from './initialValues'

type TProps = {
  userData: IUser
}

export const NewQuestion = (props: TProps) => {
  //
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(MIN_NUM_OF_ANSWERS)

  const dispatch = useDispatch()
  const { userData } = props

  const onPreview = () => setCurrentViewNum(2)
  const onGoBack = () => setCurrentViewNum(1)

  const onSubmit = values => {
    if (!userData) return dispatch(toggleNoAccessModal(true))
    return createQuestionRequest(values).then((res: AxiosResponse<IQuestion>) => {
      setCurrentViewNum(1)
      dispatch(toggleLoading(false))
      setTimeout(() => dispatch(setAppModalQuestionId(res.data._id)))
    })
  }

  return (
    <CreateQuestionForm
      initialValues={initialValues}
      onPreview={onPreview}
      onGoBack={onGoBack}
      onSubmit={onSubmit}
      currentViewNum={currentViewNum}
      currentNumOfAnswers={currentNumOfAnswers}
      setCurrentNumOfAnswers={setCurrentNumOfAnswers}
    />
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    userData: store.remoteData.user,
  })
)(NewQuestion)
