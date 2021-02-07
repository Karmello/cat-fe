import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Checkbox, Divider, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues } from 'utils/index'
import { answerQuestionRequest } from 'client/http/index'
import dict from 'dictionary/index'

import initialValues from './initialValues'

type TProps = {
  inputData: IQuestion
  disableForm?: boolean
  children?: (resetForm: () => void) => void
}

const QuestionForm = (props: TProps) => {
  //
  const { inputData, disableForm, children } = props

  const { answers } = inputData
  const { multipleChoice, maxSelectable } = inputData.options

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<any> | any => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return answerQuestionRequest(inputData, values)
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
        //
        if (children) children(resetForm)

        /* istanbul ignore next */
        const onQuestionSubmitClick = () => handleSubmit()

        return (
          <Segment basic padded>
            <Form size="huge" loading={isSubmitting}>
              {answers
                .filter(({ text }) => text)
                .map((answer, i) => {
                  const name = multipleChoice ? `answers[${i}].selected` : 'answer'
                  /* istanbul ignore next */
                  const onAnswerChange = (e, { value }) => {
                    if (multipleChoice) {
                      const numOfSelected = values.answers.filter(item => item.selected).length
                      setFieldValue(
                        name,
                        numOfSelected < maxSelectable ? !values.answers[i].selected : false
                      )
                    } else {
                      setFieldValue(name, value)
                    }
                  }
                  return (
                    <Form.Field
                      key={i}
                      control={Checkbox}
                      name={name}
                      label={answer.text}
                      value={String(i)}
                      checked={
                        multipleChoice ? values.answers[i].selected : values.answer === String(i)
                      }
                      onChange={onAnswerChange}
                      radio={!multipleChoice}
                      disabled={disableForm || isSubmitting}
                    />
                  )
                })}
            </Form>
            <Divider section />
            {inputData._id && (
              <div style={{ textAlign: 'center' }}>
                <Button
                  content={dict.modals.buttons.answer}
                  labelPosition="right"
                  icon="checkmark"
                  positive
                  disabled={
                    /* istanbul ignore next */
                    !dirty || !isValid || isSubmitting
                  }
                  type="submit"
                  onClick={onQuestionSubmitClick}
                />
              </div>
            )}
          </Segment>
        )
      }}
    </Formik>
  )
}

export default QuestionForm
