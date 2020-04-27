import React from 'react'
import { reduxForm } from 'redux-form'
import { connect, useDispatch } from 'react-redux'

import { updateQuestionRequest } from 'client/http'
import { storeUpdatedQuestion } from 'client/store/actions'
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

  const onAnswerButtonClick = () =>
    updateQuestionRequest(inputData, formValues).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
    })

  switch (didVote) {
    case false:
      return (
        <AnswerQuestionView
          isLoading={isLoading}
          inputData={inputData}
          onAnswerButtonClick={onAnswerButtonClick}
        />
      )
    case true:
      return <QuestionStatsView inputData={inputData} />
  }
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
