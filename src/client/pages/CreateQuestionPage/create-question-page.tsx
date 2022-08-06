import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Divider, Loader } from 'semantic-ui-react'
import { Formik } from 'formik'

import { MIN_NUM_OF_ANSWERS, AppError } from 'atw-shared/utils'
import { PageKey, AppSnackBarType } from 'client/utils'
import { SectionContainer } from 'client/components'
import { createQuestionRequest } from 'client/http'
import { toggleSnackBar } from 'client/store/actions'

import NewQuestionForm from './new-question-form'
import PreviewForm from './preview-form'
import initialValues from './initial-values'
import initialErrors from './initial-errors'
import { Provider, useContext } from './context'

const CreateQuestionPage = () => {
  const { t } = useTranslation()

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
          dispatch(toggleSnackBar(AppSnackBarType.Error, t('createQuestionPage.error')))
        }
      })

  return (
    <SectionContainer name={PageKey.CreateQuestionPage}>
      <Formik
        initialValues={initialValues}
        initialErrors={initialErrors}
        onSubmit={onSubmit}
        validateOnChange={false}
        validateOnBlur={false}
      >
        {formikProps => {
          const { isSubmitting } = formikProps

          return (
            <>
              <Loader indeterminate active={isSubmitting}>
                {t('createQuestionPage.loader')}
              </Loader>
              <NewQuestionForm formikProps={formikProps} />
              <PreviewForm formikProps={formikProps} />
            </>
          )
        }}
      </Formik>
      <Divider hidden section />
    </SectionContainer>
  )
}

const WithContext = () => (
  <Provider>
    <CreateQuestionPage />
  </Provider>
)

export default WithContext
