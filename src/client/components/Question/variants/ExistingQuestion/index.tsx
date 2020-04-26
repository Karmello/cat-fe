import React from 'react'
import { reduxForm } from 'redux-form'
import { connect } from 'react-redux'

import { updateQuestionRequest } from 'client/http'
import { FormName, TStore, TQuestionModel, TExistingQuestionFormValues } from 'utils/index'
import { AnswerQuestionView, QuestionStatsView } from './../../views'
import initialValues from './initialValues'

type TProps = {
  inputData: TQuestionModel
}

type TStateProps = {
  formValues: TExistingQuestionFormValues
}

export const ExistingQuestion = ({ inputData, formValues }: TProps & TStateProps) => {
  //
  const didVote = inputData.answers.some(answer =>
    answer.votes.includes('123412341234123412341234')
  )

  const onAnswerButtonClick = () => updateQuestionRequest(inputData, formValues)

  switch (didVote) {
    case false:
      return <AnswerQuestionView inputData={inputData} onAnswerButtonClick={onAnswerButtonClick} />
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
      formValues: store.form[FormName.ExistingQuestionForm].values,
    })
  )(ExistingQuestion)
)
