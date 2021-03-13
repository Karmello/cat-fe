import React from 'react'
import { Form, Checkbox, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues } from 'utils/index'

type TProps = {
  inputData: IQuestion
  disableForm?: boolean
  isSubmitting: boolean
  setFieldValue: (fieldName: string, value: any) => void
  values: TAnswerQuestionFormValues
}

const QuestionForm = (props: TProps) => {
  //
  const { inputData, disableForm, isSubmitting, setFieldValue, values } = props

  const { answers } = inputData
  const { multipleChoice, maxSelectable } = inputData.options

  return (
    <Segment basic padded>
      <Form size="huge" loading={isSubmitting}>
        {answers
          .filter(({ text }) => text)
          .map((answer, i) => {
            const name = multipleChoice ? `answers[${i}].selected` : 'answer'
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
                checked={multipleChoice ? values.answers[i].selected : values.answer === String(i)}
                onChange={onAnswerChange}
                radio={!multipleChoice}
                disabled={disableForm || isSubmitting}
              />
            )
          })}
      </Form>
    </Segment>
  )
}

export default QuestionForm
