import React, { useState } from 'react'
import { reduxForm, InjectedFormProps } from 'redux-form'
import { connect } from 'react-redux'

import { FormName, T_Store, T_QuestionModel } from 'utils/index'
import DesignQuestionView from './../../views/DesignQuestionView'
import PreviewQuestionView from './../../views/PreviewQuestionView'
import initialValues from './initialValues'

type T_StateProps = {
  formValues: T_QuestionModel
}

export const CreateQuestion = (props: T_StateProps) => {
  //
  const { formValues } = props
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(
    Object.keys(formValues.answers).length
  )

  const _props = props as InjectedFormProps & T_StateProps

  const onValidationSuccess = () => setCurrentViewNum(2)
  const onBackButtonClick = () => setCurrentViewNum(1)
  const onCreateButtonClick = () => alert(JSON.stringify(formValues, null, '  '))

  switch (currentViewNum) {
    case 1:
      return (
        <DesignQuestionView
          onValidationSuccess={onValidationSuccess}
          currentNumOfAnswers={currentNumOfAnswers}
          setCurrentNumOfAnswers={setCurrentNumOfAnswers}
          formValues={formValues}
          {..._props}
        />
      )
    case 2:
      return (
        <PreviewQuestionView
          onBackButtonClick={onBackButtonClick}
          onCreateButtonClick={onCreateButtonClick}
          formValues={formValues}
          currentNumOfAnswers={currentNumOfAnswers}
        />
      )
  }
}

export default reduxForm<T_QuestionModel>({
  form: FormName.CreateQuestionForm,
  initialValues,
})(
  connect(
    /* istanbul ignore next */
    (store: T_Store) => ({
      formValues: store.form[FormName.CreateQuestionForm].values,
    })
  )(CreateQuestion)
)
