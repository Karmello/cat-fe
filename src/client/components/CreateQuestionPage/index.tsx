import React from 'react'
import { useDispatch } from 'react-redux'
import { Divider, Loader, Button } from 'semantic-ui-react'
import { Formik } from 'formik'

import { MIN_NUM_OF_ANSWERS, AppError, IQuestion } from 'shared/utils/index'
import { PageKey, AppSnackBarType } from 'utils/index'
import { MySection, QuestionSubmitForm } from 'client/components/index'
import { createQuestionRequest } from 'client/http/index'
import { toggleSnackBar } from 'client/store/actions/index'
import dict from 'dictionary/index'

import NewQuestionForm from './new-question-form'
import initialValues from './initialValues'
import initialErrors from './initialErrors'
import { Provider, useContext } from './context'

const CreateQuestionPage = () => {
  //
  return (
    <Provider>
      {() => {
        const { currentViewNum, setCurrentViewNum, setCurrentNumOfAnswers } = useContext()
        const dispatch = useDispatch()

        const onGoBack = () => {
          setCurrentViewNum(1)
          window.scrollTo(0, 0)
        }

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
                const { values, isSubmitting, handleSubmit } = formikProps

                const onSubmitBtnClick = () => handleSubmit()

                return (
                  <>
                    <Loader indeterminate active={isSubmitting}>
                      {dict.createQuestionPage.loader}
                    </Loader>
                    {currentViewNum === 1 && <NewQuestionForm formikProps={formikProps} />}
                    {currentViewNum === 2 && (
                      <div style={{ maxWidth: '450px', margin: ' 0 auto' }}>
                        <QuestionSubmitForm
                          previewMode={true}
                          inputData={
                            {
                              ...values,
                              answers: values.answers.filter(({ text }) => text).map(item => item.text),
                            } as IQuestion
                          }
                        />
                        <Divider hidden />
                        <Button.Group floated="right">
                          <Button color="blue" onClick={() => !isSubmitting && onGoBack()} basic>
                            {dict.createQuestionPage.buttons.back}
                          </Button>
                          <Button color="blue" onClick={() => !isSubmitting && onSubmitBtnClick()}>
                            {dict.createQuestionPage.buttons.create}
                          </Button>
                        </Button.Group>
                      </div>
                    )}
                  </>
                )
              }}
            </Formik>
            <Divider hidden section />
          </MySection>
        )
      }}
    </Provider>
  )
}

export default CreateQuestionPage
