import React, { useState } from 'react'
import { reduxForm, InjectedFormProps } from 'redux-form'
import { connect } from 'react-redux'

import { FormName, T_Store, T_CreateQuestionFormValues } from 'utils/index'
import DesignQuestionView from './../../views/DesignQuestionView'
import PreviewQuestionView from './../../views/PreviewQuestionView'
import { onValidationSuccess, onBackButtonClick, onSubmitButtonClick } from './onHandlers'
import initialValues from './initialValues'

type T_StateProps = {
  formValues: T_CreateQuestionFormValues
}

const CreateQuestion = (props: InjectedFormProps & T_StateProps) => {
  //
  const { formValues } = props
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(
    Object.keys(formValues.answers).length
  )

  switch (currentViewNum) {
    case 1:
      return (
        <DesignQuestionView
          onValidationSuccess={onValidationSuccess(setCurrentViewNum)}
          currentNumOfAnswers={currentNumOfAnswers}
          setCurrentNumOfAnswers={setCurrentNumOfAnswers}
          {...props}
        />
      )
    case 2:
      return (
        <PreviewQuestionView
          onBackButtonClick={onBackButtonClick(setCurrentViewNum)}
          onSubmitButtonClick={onSubmitButtonClick}
          formValues={formValues}
          currentNumOfAnswers={currentNumOfAnswers}
        />
      )
  }
}

export default reduxForm({
  form: FormName.CreateQuestionForm,
  initialValues,
})(
  connect((store: T_Store) => ({
    formValues: store.form[FormName.CreateQuestionForm].values,
  }))(CreateQuestion)
)
