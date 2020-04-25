import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { AxiosResponse } from 'axios'

import {
  FormName,
  TStore,
  TQuestionModel,
  TCreateQuestionFormValues,
  TFormProps,
  PageKey,
} from 'utils/index'

import { createQuestionRequest } from 'client/http'
import { getPageConfigByKey } from 'client/helpers'
import { DesignQuestionView, PreviewQuestionView } from './../../views'
import initialValues from './initialValues'

type TStateProps = {
  formValues: TCreateQuestionFormValues
}

export const CreateQuestion = (props: TStateProps & TFormProps) => {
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
    createQuestionRequest(formValues).then((res: AxiosResponse<TQuestionModel>) =>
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

export default reduxForm<TCreateQuestionFormValues>({
  form: FormName.CreateQuestionForm,
  initialValues,
  touchOnBlur: false,
})(
  connect(
    /* istanbul ignore next */
    (store: TStore) => ({
      formValues: store.form[FormName.CreateQuestionForm].values,
    })
  )(CreateQuestion)
)
