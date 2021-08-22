import React from 'react'
import { Form, Checkbox, Segment, Button, Divider, Header, ButtonGroup } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TAnswerQuestionFormValues } from 'utils/index'
import { MyDivider } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  inputData: IQuestion
  previewMode?: boolean
  reanswerMode: boolean
  isSubmitting: boolean
  isValid: boolean
  dirty: boolean
  values: TAnswerQuestionFormValues
  setFieldValue: (fieldName: string, value: any) => void
  onQuestionSubmitClick: () => void
  onClearClick: () => void
  makingRequest: boolean
  setReanswerMode: (modeOn: boolean) => void
}

const QuestionAnswers = ({
  inputData,
  previewMode,
  reanswerMode,
  isSubmitting,
  isValid,
  dirty,
  values,
  setFieldValue,
  onQuestionSubmitClick,
  onClearClick,
  makingRequest,
  setReanswerMode,
}: TProps) => {
  //
  const { answers } = inputData
  const { multipleChoice, maxSelectable } = inputData.options

  const onCancelClick = () => setReanswerMode(false)

  return (
    <>
      <Segment basic>
        {multipleChoice && maxSelectable < answers.length && (
          <>
            <Header
              as="h5"
              color="blue"
              content={dict.forms.answerQuestionForm.maxSelectableInfo(maxSelectable)}
            />
            <MyDivider height="5px" />
          </>
        )}
        <Form loading={isSubmitting}>
          {answers.map((answer, i) => {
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
              <div key={i}>
                <Form.Field
                  control={Checkbox}
                  name={name}
                  label={answer}
                  value={String(i)}
                  checked={
                    multipleChoice ? values.answers[i].selected : values.answer === String(i)
                  }
                  onChange={onAnswerChange}
                  radio={!multipleChoice}
                  disabled={isSubmitting}
                />
                {i < answers.length - 1 && <MyDivider height="15px" />}
              </div>
            )
          })}
        </Form>
      </Segment>
      <Divider section />
      {!previewMode && (
        <div style={{ textAlign: 'right' }}>
          <ButtonGroup>
            {reanswerMode && (
              <Button content={dict.modals.buttons.cancel} onClick={onCancelClick} />
            )}
            <Button
              content={dict.modals.buttons.clear}
              disabled={isSubmitting || !isValid || !dirty || makingRequest}
              onClick={onClearClick}
            />
            <Button
              positive
              type="submit"
              labelPosition="right"
              icon="checkmark"
              content={dict.modals.buttons.answer}
              disabled={isSubmitting || !isValid || !dirty || makingRequest}
              onClick={onQuestionSubmitClick}
            />
          </ButtonGroup>
        </div>
      )}
    </>
  )
}

export default QuestionAnswers
