import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect, useDispatch } from 'react-redux'
import { Zoom } from '@material-ui/core'

import { IQuestion, IAnswer, IVote } from 'shared/utils/index'
import { updateQuestionRequest } from 'client/http'
import { storeUpdatedQuestion, setAppModalQuestionId, toggleLoading } from 'client/store/actions'
import { FormName, TStore, TExistingQuestionFormValues } from 'utils/index'
import { AnswerQuestionView, QuestionStatsView } from './../../views'
import initialValues from './initialValues'

type TProps = {
  inputData: IQuestion
}

type TStateProps = {
  isLoading: boolean
  formValues: TExistingQuestionFormValues
}

export const ExistingQuestion = ({ isLoading, inputData, formValues }: TProps & TStateProps) => {
  //
  const dispatch = useDispatch()

  const didVote = inputData.answers.some((answer: IAnswer) => {
    const vote = answer.votes as IVote
    return vote.didVote
  })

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
      hideAppLoader={() => dispatch(toggleLoading(false))}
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
