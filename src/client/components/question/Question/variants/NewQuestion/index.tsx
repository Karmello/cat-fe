import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect, useDispatch } from 'react-redux'
import { AxiosResponse } from 'axios'

import { IQuestion, IUser } from 'shared/utils/index'
import { FormName, TStore, TNewQuestionFormValues, TFormProps } from 'utils/index'

import { setAppModalQuestionId, toggleLoading, toggleNoAccessModal } from 'client/store/actions'
import { createQuestionRequest } from 'client/http'
import { DesignQuestionView, PreviewQuestionView } from './../../views'
import initialValues from './initialValues'

type TStateProps = {
  formValues: TNewQuestionFormValues
  userData: IUser
}

export const NewQuestion = (props: TStateProps & TFormProps) => {
  //
  const { formValues, userData, reset, handleSubmit, pristine, submitting } = props
  const dispatch = useDispatch()
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(
    Object.keys(formValues.answers).length
  )

  const onValidationSuccess = () => setCurrentViewNum(2)
  const onBackButtonClick = () => setCurrentViewNum(1)
  const onCreateButtonClick = () => {
    if (!userData) return dispatch(toggleNoAccessModal(true))
    return createQuestionRequest(formValues).then((res: AxiosResponse<IQuestion>) => {
      reset()
      setCurrentViewNum(1)
      dispatch(toggleLoading(false))
      setTimeout(() => dispatch(setAppModalQuestionId(res.data._id)))
    })
  }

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

export default reduxForm<TNewQuestionFormValues>({
  form: FormName.NewQuestionForm,
  initialValues,
  touchOnBlur: false,
})(
  connect(
    /* istanbul ignore next */
    (store: TStore) => ({
      formValues: store.form[FormName.NewQuestionForm].values,
      userData: store.remoteData.user,
    })
  )(NewQuestion)
)
