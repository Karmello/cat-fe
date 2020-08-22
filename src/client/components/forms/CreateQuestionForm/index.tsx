import React, { useState } from 'react'
import { reduxForm } from 'redux-form'
import { connect, useDispatch } from 'react-redux'
import { AxiosResponse } from 'axios'
import { Paper } from '@material-ui/core'

import { IQuestion, IUser } from 'shared/utils/index'
import { FormName, TStore, TNewQuestionFormValues, TFormProps } from 'utils/index'

import { setAppModalQuestionId, toggleLoading, toggleNoAccessModal } from 'client/store/actions'
import { createQuestionRequest } from 'client/http'

import DesignQuestionView from './DesignQuestionView'
import PreviewQuestionView from './PreviewQuestionView'
import initialValues from './initialValues'

type TStateProps = {
  formValues: TNewQuestionFormValues
  userData: IUser
}

export const NewQuestion = (props: TStateProps & TFormProps) => {
  //
  const { formValues, userData, initialize, handleSubmit, change } = props
  const dispatch = useDispatch()
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(
    Object.keys(formValues.answers).length
  )

  const onSyncValidationSuccess = () => setCurrentViewNum(2)
  const onBackButtonClick = () => setCurrentViewNum(1)

  const onCreateButtonClick = () => {
    if (!userData) return dispatch(toggleNoAccessModal(true))
    return createQuestionRequest(formValues).then((res: AxiosResponse<IQuestion>) => {
      initialize(initialValues)
      setCurrentViewNum(1)
      dispatch(toggleLoading(false))
      setTimeout(() => dispatch(setAppModalQuestionId(res.data._id)))
    })
  }

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <Paper>
        {currentViewNum === 1 && (
          <DesignQuestionView
            onSyncValidationSuccess={onSyncValidationSuccess}
            currentNumOfAnswers={currentNumOfAnswers}
            setCurrentNumOfAnswers={setCurrentNumOfAnswers}
            formValues={formValues}
            initialize={() => initialize(initialValues)}
            handleSubmit={handleSubmit}
            change={change}
          />
        )}
        {currentViewNum === 2 && (
          <PreviewQuestionView
            onBackButtonClick={onBackButtonClick}
            onCreateButtonClick={onCreateButtonClick}
            formValues={formValues}
            currentNumOfAnswers={currentNumOfAnswers}
          />
        )}
      </Paper>
    </div>
  )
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
