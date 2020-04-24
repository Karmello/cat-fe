import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { AxiosResponse } from 'axios'

import { createQuestionRequest } from 'client/http'
import { getPageConfigByKey } from 'client/helpers'
import { FormName, T_Store, T_QuestionModel, T_FormProps, PageKey } from 'utils/index'
import { DesignQuestionView, PreviewQuestionView } from './../../views'
import initialValues from './initialValues'

type T_StateProps = {
  formValues: T_QuestionModel
}

export const CreateQuestion = (props: T_StateProps & T_FormProps) => {
  //
  const { formValues, reset, handleSubmit, pristine, submitting } = props
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(
    Object.keys(formValues.answers).length
  )
  const { push } = useHistory()

  const onValidationSuccess = () => setCurrentViewNum(2)
  const onBackButtonClick = () => setCurrentViewNum(1)
  const onCreateButtonClick = () =>
    createQuestionRequest(formValues).then((res: AxiosResponse<T_QuestionModel>) =>
      push(getPageConfigByKey(PageKey.QuestionPage).path + `?id=${res.data._id}`)
    )

  switch (currentViewNum) {
    case 1:
      return (
        <DesignQuestionView
          onValidationSuccess={onValidationSuccess}
          currentNumOfAnswers={currentNumOfAnswers}
          setCurrentNumOfAnswers={setCurrentNumOfAnswers}
          formValues={formValues}
          pristine={pristine}
          submitting={submitting}
          reset={reset}
          handleSubmit={handleSubmit}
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
  touchOnBlur: false,
})(
  connect(
    /* istanbul ignore next */
    (store: T_Store) => ({
      formValues: store.form[FormName.CreateQuestionForm].values,
    })
  )(CreateQuestion)
)
