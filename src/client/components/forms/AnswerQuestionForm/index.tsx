import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect, useDispatch } from 'react-redux'
import { Zoom } from '@material-ui/core'

import {
  storeUpdatedQuestion,
  setAppModalQuestionId,
  toggleLoading,
  toggleNoAccessModal,
} from 'client/store/actions'

import { IQuestion, IUser } from 'shared/utils/index'
import { updateQuestionRequest } from 'client/http'
import { FormName, TStore, TExistingQuestionFormValues, TFormProps } from 'utils/index'

import AnswerQuestionView from './AnswerQuestionView'
import QuestionStatsView from './QuestionStatsView'
import initialValues from './initialValues'

type TProps = {
  inputData: IQuestion
}

type TStateProps = {
  isLoading: boolean
  formValues: TExistingQuestionFormValues
  userData: IUser
}

export const ExistingQuestion = ({
  isLoading,
  inputData,
  formValues,
  userData,
  change,
}: TProps & TStateProps & TFormProps) => {
  //
  const dispatch = useDispatch()
  const [zoomIn, setZoomIn] = useState(false)

  const didVote = inputData.answers.some(answer => answer.votesInfo.didVote)

  const onAnswerButtonClick = () => {
    if (!userData) return dispatch(toggleNoAccessModal(true))
    if (!formValues.answer && !formValues.answers.some(item => item.selected)) return
    return updateQuestionRequest(inputData, formValues).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
      setZoomIn(true)
    })
  }

  const renderQuestionStatsView = () => (
    <QuestionStatsView
      inputData={inputData}
      closeAppModal={() => dispatch(setAppModalQuestionId(null))}
      hideAppLoader={() => dispatch(toggleLoading(false))}
    />
  )

  return (
    <>
      {!didVote ? (
        <AnswerQuestionView
          isLoading={isLoading}
          inputData={inputData}
          formValues={formValues}
          onAnswerButtonClick={onAnswerButtonClick}
          closeAppModal={() => dispatch(setAppModalQuestionId(null))}
          change={change}
        />
      ) : zoomIn ? (
        <Zoom in={zoomIn}>
          <div>{renderQuestionStatsView()}</div>
        </Zoom>
      ) : (
        renderQuestionStatsView()
      )}
    </>
  )
}

export default reduxForm<TExistingQuestionFormValues, TProps>({
  form: FormName.ExistingQuestionForm,
  initialValues,
})(
  connect(
    /* istanbul ignore next */
    (store: TStore) => ({
      isLoading: store.app.isLoading,
      formValues: store.form[FormName.ExistingQuestionForm].values,
      userData: store.remoteData.user,
    })
  )(ExistingQuestion)
)
