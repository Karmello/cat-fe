import React from 'react'
import { useDispatch } from 'react-redux'
import { Divider, Loader } from 'semantic-ui-react'
import { Formik } from 'formik'

import { MIN_NUM_OF_ANSWERS, AppError } from 'atw-shared/utils'
import { PageKey, AppSnackBarType } from 'client/utils'
import { MySection } from 'client/components'
import { createQuestionRequest } from 'client/http'
import { toggleSnackBar } from 'client/store/actions'
import dict from 'client/dictionary'

import NewQuestionForm from './new-question-form'
import PreviewForm from './preview-form'
import initialValues from './initialValues'
import initialErrors from './initialErrors'
import { Provider, useContext } from './context'

const CreateQuestionPage = () => {
  //
  const { setCurrentViewNum, setCurrentNumOfAnswers } = useContext()
  const dispatch = useDispatch()

  const onSubmit = (values, { resetForm }) =>
    createQuestionRequest({
      ...values,
      answers: values.answers.filter(({ text }) => text).map(item => item.text),
    })
      .then(() => {
        resetForm({ values: '' })
        setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
        setCurrentViewNum(1)
      })
      .catch(err => {
        if (err !== AppError.IllegalAction) {
          resetForm({ values: '' })
          setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
          setCurrentViewNum(1)
          dispatch(toggleSnackBar(AppSnackBarType.Error, dict.createQuestionPage.error))
        }
      })

  return (
    <MySection name={PageKey.CreateQuestionPage}>
      <Formik
        initialValues={initialValues}
        initialErrors={initialErrors}
        onSubmit={onSubmit}
        validateOnChange={false}
        validateOnBlur={false}
      >
        {formikProps => {
          //
          const { isSubmitting } = formikProps

          return (
            <>
              <Loader indeterminate active={isSubmitting}>
                {dict.createQuestionPage.loader}
              </Loader>
              <NewQuestionForm formikProps={formikProps} />
              <PreviewForm formikProps={formikProps} />
            </>
          )
        }}
      </Formik>
      <Divider hidden section />
    </MySection>
  )
}

const WithContext = () => (
  <Provider>
    <CreateQuestionPage />
  </Provider>
)

export default WithContext
