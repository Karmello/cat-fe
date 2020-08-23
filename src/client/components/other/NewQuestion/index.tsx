import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { AxiosResponse } from 'axios'
import { Header, Icon, Divider } from 'semantic-ui-react'

import { IQuestion, IUser, MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'shared/utils/index'
import { setAppModalQuestionId, toggleLoading, toggleNoAccessModal } from 'client/store/actions'
import { CreateQuestionForm } from 'client/components/index'
import { createQuestionRequest } from 'client/http'
import { TStore } from 'utils/index'

import dict from 'client/components/dictionary'

type TProps = {
  userData: IUser
}

export const NewQuestion = (props: TProps) => {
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

  const onSubmit = values => {
    if (!userData) return dispatch(toggleNoAccessModal(true))
    return createQuestionRequest(values).then((res: AxiosResponse<IQuestion>) => {
      setCurrentViewNum(1)
      dispatch(toggleLoading(false))
      setTimeout(() => dispatch(setAppModalQuestionId(res.data._id)))
    })
  }

  return (
    <>
      <Header
        as="h3"
        dividing
        icon={<Icon name="question circle" color="blue" />}
        content={dict.createNewQuestion}
      />
      <Divider hidden />
      <CreateQuestionForm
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
    </>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    userData: store.remoteData.user,
  })
)(NewQuestion)
