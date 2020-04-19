import React from 'react'
import { reduxForm, InjectedFormProps } from 'redux-form'
import { connect } from 'react-redux'

import { FormName, T_Store, T_QuestionModel } from 'utils/index'

import AnswerQuestionView from './../../views/AnswerQuestionView'
import initialValues from './initialValues'

type T_StateProps = {
  formValues: T_QuestionModel
}

type T_Props = {
  inputData: T_QuestionModel
}

const CreateQuestion = ({ inputData, formValues }: InjectedFormProps & T_StateProps & T_Props) => (
  <AnswerQuestionView inputData={inputData} outputData={formValues} />
)

export default reduxForm<T_QuestionModel, T_Props>({
  form: FormName.AnswerQuestionForm,
  initialValues,
})(
  connect((store: T_Store) => ({
    formValues: store.form[FormName.AnswerQuestionForm].values,
  }))(CreateQuestion)
)
