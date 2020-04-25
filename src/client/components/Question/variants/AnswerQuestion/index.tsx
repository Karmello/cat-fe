import React from 'react'
import { reduxForm } from 'redux-form'
import { connect } from 'react-redux'

import { FormName, T_Store, T_QuestionModel } from 'utils/index'
import AnswerQuestionView from './../../views/AnswerQuestionView'
import initialValues from './initialValues'
import { updateQuestionRequest } from 'client/http'

type T_Props = {
  inputData: T_QuestionModel
}

type T_StateProps = {
  formValues: T_QuestionModel
}

export const AnswerQuestion = ({ inputData, formValues }: T_Props & T_StateProps) => {
  const onAnswerButtonClick = () => updateQuestionRequest(formValues)
  return <AnswerQuestionView inputData={inputData} onAnswerButtonClick={onAnswerButtonClick} />
}

export default reduxForm<T_QuestionModel, T_Props>({
  form: FormName.AnswerQuestionForm,
  initialValues,
})(
  connect(
    /* istanbul ignore next */
    (store: T_Store) => ({
      formValues: store.form[FormName.AnswerQuestionForm].values,
    })
  )(AnswerQuestion)
)
