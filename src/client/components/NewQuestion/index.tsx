import React, { useState } from 'react'
import { reduxForm, InjectedFormProps } from 'redux-form'
import { connect } from 'react-redux'

import { FormName, T_Store, T_NewQuestionFormValues } from 'utils/index'
import { onValidationSuccess, onBackButtonClick, onSubmitButtonClick } from './helpers/onHandlers'
import Form from './components/Form'
import Preview from './components/Preview'
//import initialValues from './initialValues'
import initialValues from 'src/mocks/newQuestionInitialValues'

type T_StateProps = {
  formValues: T_NewQuestionFormValues
}

const NewQuestion = (props: InjectedFormProps & T_StateProps) => {
  //
  const { formValues } = props
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(
    Object.keys(formValues.answers).length
  )

  switch (currentViewNum) {
    case 1:
      return (
        <Form
          onValidationSuccess={onValidationSuccess(setCurrentViewNum)}
          currentNumOfAnswers={currentNumOfAnswers}
          setCurrentNumOfAnswers={setCurrentNumOfAnswers}
          {...props}
        />
      )
    case 2:
      return (
        <Preview
          onBackButtonClick={onBackButtonClick(setCurrentViewNum)}
          onSubmitButtonClick={onSubmitButtonClick}
          formValues={formValues}
          currentNumOfAnswers={currentNumOfAnswers}
        />
      )
  }
}

export default reduxForm({
  form: FormName.NewQuestionForm,
  initialValues,
})(
  connect((store: T_Store) => ({
    formValues: store.form[FormName.NewQuestionForm].values,
  }))(NewQuestion)
)
