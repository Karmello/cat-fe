import React from 'react'
import { Form, Checkbox, Segment, Button, Divider } from 'semantic-ui-react'

import { TAnswerQuestionFormProps } from 'utils/index'
import dict from 'dictionary/index'

const QuestionForm = (props: TAnswerQuestionFormProps) => {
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
      <Divider section />
      <div style={{ textAlign: 'center' }}>
        <Button
          content={dict.modals.buttons.answer}
          labelPosition="right"
          icon="checkmark"
          positive
          disabled={props.disabled}
          type="submit"
          onClick={props.onQuestionSubmitClick}
          style={{ margin: 0 }}
        />
      </div>
    </Segment>
  )
}

export default QuestionForm
