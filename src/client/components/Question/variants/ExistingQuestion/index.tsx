import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect, useDispatch } from 'react-redux'
import { Zoom } from '@material-ui/core'

import { updateQuestionRequest } from 'client/http'
import { storeUpdatedQuestion, setAppModalQuestionId } from 'client/store/actions'
import { FormName, TStore, TQuestionModel, TExistingQuestionFormValues } from 'utils/index'
import { AnswerQuestionView, QuestionStatsView } from './../../views'
import initialValues from './initialValues'

type TProps = {
  inputData: TQuestionModel
}

type TStateProps = {
  isLoading: boolean
  formValues: TExistingQuestionFormValues
}

export const ExistingQuestion = ({ isLoading, inputData, formValues }: TProps & TStateProps) => {
  //
  const dispatch = useDispatch()

  const didVote = inputData.answers.some(answer =>
    answer.votes.includes('123412341234123412341234')
  )

  const [zoomIn, setZoomIn] = useState(false)

  const onAnswerButtonClick = () =>
    updateQuestionRequest(inputData, formValues).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
      setZoomIn(true)
    })

  const renderQuestionStatsView = () => (
    <QuestionStatsView
      inputData={inputData}
      closeAppModal={() => dispatch(setAppModalQuestionId(null))}
    />
  )

  return (
    <>
      {!didVote ? (
        <AnswerQuestionView
          isLoading={isLoading}
          inputData={inputData}
          onAnswerButtonClick={onAnswerButtonClick}
          closeAppModal={() => dispatch(setAppModalQuestionId(null))}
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
    })
  )(ExistingQuestion)
)
