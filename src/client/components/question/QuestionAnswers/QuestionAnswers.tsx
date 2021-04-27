import React from 'react'
import { Form, Checkbox, Segment, Button, Divider, Header } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TAnswerQuestionFormValues } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  inputData: IQuestion
  previewMode?: boolean
  isSubmitting: boolean
  isValid: boolean
  dirty: boolean
  values: TAnswerQuestionFormValues
  setFieldValue: (fieldName: string, value: any) => void
  onQuestionSubmitClick: () => void
  makingRequest: boolean
}

const QuestionAnswers = ({
  inputData,
  previewMode,
  isSubmitting,
  isValid,
  dirty,
  values,
  setFieldValue,
  onQuestionSubmitClick,
  makingRequest,
}: TProps) => {
  //
  const { answers } = inputData
  const { multipleChoice, maxSelectable } = inputData.options

  return (
    <>
      <Segment basic>
        {multipleChoice && maxSelectable < answers.length && (
          <Header
            as="h5"
            color="blue"
            content={dict.forms.answerQuestionForm.maxSelectableInfo(maxSelectable)}
          />
        )}
        <Form size="huge" loading={isSubmitting}>
          {answers
            // .filter(({ text }) => text)
            // TODO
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
                  // label={answer.text}
                  label={'TODO'}
                  value={String(i)}
                  checked={
                    multipleChoice ? values.answers[i].selected : values.answer === String(i)
                  }
                  onChange={onAnswerChange}
                  radio={!multipleChoice}
                  disabled={isSubmitting}
                />
              )
            })}
        </Form>
      </Segment>
      <Divider section />
      {!previewMode && (
        <div style={{ textAlign: 'right' }}>
          <Button
            positive
            type="submit"
            labelPosition="right"
            icon="checkmark"
            content={dict.modals.buttons.answer}
            disabled={isSubmitting || !isValid || !dirty || makingRequest}
            onClick={onQuestionSubmitClick}
          />
        </div>
      )}
    </>
  )
}

export default QuestionAnswers
