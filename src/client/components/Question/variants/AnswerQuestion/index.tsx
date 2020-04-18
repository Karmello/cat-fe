import React from 'react'
import { reduxForm, InjectedFormProps } from 'redux-form'
import { connect } from 'react-redux'

import { FormName, T_Store, T_CreateQuestionFormValues } from 'utils/index'
import initialValues from './initialValues'

type T_StateProps = {
  formValues: T_CreateQuestionFormValues
}

const CreateQuestion = (props: InjectedFormProps & T_StateProps) => {
  //
  return <div>AnswerQuestion component</div>
}

export default reduxForm({
  form: FormName.AnswerQuestionForm,
  initialValues,
})(
  connect((store: T_Store) => ({
    formValues: store.form[FormName.AnswerQuestionForm].values,
  }))(CreateQuestion)
)
