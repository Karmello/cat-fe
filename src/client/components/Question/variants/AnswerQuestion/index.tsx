import React from 'react'
import { reduxForm } from 'redux-form'
import { connect } from 'react-redux'

import { FormName, T_Store, T_QuestionModel, T_AnswerModel } from 'utils/index'

import AnswerQuestionView from './../../views/AnswerQuestionView'
import initialValues from './initialValues'

type T_Props = {
  inputData: T_QuestionModel
}

type T_StateProps = {
  formValues: T_AnswerModel
}

export const AnswerQuestion = ({ inputData, formValues }: T_Props & T_StateProps) => (
  <AnswerQuestionView inputData={inputData} outputData={formValues} />
)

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
