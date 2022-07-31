import { Formik, FormikProps } from 'formik'
import { Divider } from 'semantic-ui-react'

import { QuestionSubmitFormValues } from 'client/utils'
import { createAnswerRequest, updateAnswerRequest } from 'client/http'
import { useStoreData, useCurrentQuestionContext } from 'client/hooks'

import Answers from './answers'
import QuestionStats from './QuestionStats/question-stats'
import initialValues from './initialValues'

const QuestionSubmitForm = () => {
  const { isInReanswerMode, setIsInReanswerMode } = useCurrentQuestionContext()

  const {
    api: { question },
  } = useStoreData()

  const onSubmit = (
    values: QuestionSubmitFormValues,
    { resetForm }
  ): Promise<unknown> => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    if (isInReanswerMode) {
      updateAnswerRequest(question, values).then(() => {
        setIsInReanswerMode(false)
        resetForm()
      })
    } else {
      createAnswerRequest(question, values).catch(() => {
        resetForm()
      })
    }
  }

  return (
    <>
      {question && (
        <Formik initialValues={initialValues} onSubmit={onSubmit}>
          {(formikProps: FormikProps<QuestionSubmitFormValues>) => {
            return (
              <>
                <Divider />
                {!question.voting || isInReanswerMode ? (
                  <Answers formikProps={formikProps} />
                ) : (
                  <QuestionStats inputData={question} />
                )}
              </>
            )
          }}
        </Formik>
      )}
    </>
  )
}

export default QuestionSubmitForm
