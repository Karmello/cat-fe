import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect } from 'react-redux'
import { AxiosResponse } from 'axios'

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
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)

  const onAnswerButtonClick = () =>
    updateQuestionRequest(inputData._id, formValues).then((res: AxiosResponse<TQuestionModel>) => {
      setCurrentViewNum(2)
    })

  switch (currentViewNum) {
    case 1:
      return <AnswerQuestionView inputData={inputData} onAnswerButtonClick={onAnswerButtonClick} />
    case 2:
      return <QuestionStatsView inputData={inputData} />
  }
}

export default reduxForm<TQuestionModel, TProps>({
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
