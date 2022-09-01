import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Divider, Loader } from 'semantic-ui-react'
import { Formik } from 'formik'

import { MIN_NUM_OF_ANSWERS, AppError, IQuestion } from 'atw-shared/utils'
import { PageKey, ModalName } from 'client/utils'
import { SectionContainer } from 'client/components'
import { toggleModal, setNewQuestion } from 'client/store/actions'
import { useCreateQuestion } from 'client/api'
import { isAccountFull } from 'client/hooks/useStoreData'

import NewQuestionForm from './new-question-form'
import PreviewForm from './preview-form'
import initialValues from './initial-values'
import initialErrors from './initial-errors'
import { Provider, useContext } from './context'

const CreateQuestionPage = () => {
  const { t } = useTranslation()

  const { setCurrentViewNum, setCurrentNumOfAnswers } = useContext()
  const dispatch = useDispatch()
  const { mutateAsync: createQuestion } = useCreateQuestion()

  useEffect(() => {
    return () => {
      dispatch(setNewQuestion(null))
    }
  }, [])

  const onSubmit = (values, { resetForm }) => {
    if (isAccountFull()) {
      return createQuestion({
        ...values,
        answers: values.answers.filter(({ text }) => text).map(item => item.text),
      }).then(
        (data: IQuestion) => {
          resetForm({ values: '' })
          setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
          setCurrentViewNum(1)
          dispatch(setNewQuestion(data))
          dispatch(toggleModal(ModalName.QuestionModal, true, data._id.toString()))
        },
        err => {
          if (err !== AppError.IllegalAction) {
            resetForm({ values: '' })
            setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
            setCurrentViewNum(1)
          }
        }
      )
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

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
