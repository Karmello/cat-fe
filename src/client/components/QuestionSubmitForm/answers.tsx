import React from 'react'
import { FormikProps } from 'formik'
import {
  Form,
  Checkbox,
  Segment,
  Button,
  Divider,
  Header,
  ButtonGroup,
} from 'semantic-ui-react'

import { QuestionSubmitFormValues } from 'client/utils'
import { MyDivider } from 'client/components'
import { useStoreData, useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

type Props = {
  formikProps: FormikProps<QuestionSubmitFormValues>
}

const Answers = ({ formikProps }: Props) => {
  //
  const { handleSubmit, isSubmitting, isValid, dirty, values, setFieldValue, resetForm } =
    formikProps
  const { isInReanswerMode, setIsInReanswerMode } = useCurrentQuestionContext()
  const {
    api: { question },
  } = useStoreData()

  const { answers } = question
  const { multipleChoice, maxSelectable } = question.options

  const onSubmitClick = () => handleSubmit()
  const onClearClick = () => resetForm()
  const onCancelClick = () => setIsInReanswerMode(false)

  return (
    <>
      <Segment basic>
        {multipleChoice && maxSelectable < answers.length && (
          <>
            <Header
              as="h5"
              color="blue"
              content={dict.forms.questionSubmiForm.maxSelectableInfo(maxSelectable)}
            />
            <MyDivider height="5px" />
          </>
        )}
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
                  multipleChoice
                    ? values.answers[i].selected
                    : values.answer === String(i)
                }
                onChange={onAnswerChange}
                radio={!multipleChoice}
                disabled={isSubmitting}
              />
              {i < answers.length - 1 && <MyDivider />}
            </div>
          )
        })}
      </Segment>
      <Divider section />
      <div style={{ textAlign: 'right' }}>
        <ButtonGroup>
          {isInReanswerMode && (
            <Button content={dict.modals.buttons.cancel} onClick={onCancelClick} />
          )}
          <Button
            content={dict.modals.buttons.clear}
            disabled={isSubmitting || !isValid || !dirty}
            onClick={onClearClick}
          />
          <Button
            positive
            type="submit"
            labelPosition="right"
            icon="checkmark"
            content={dict.modals.buttons.answer}
            disabled={isSubmitting || !isValid || !dirty}
            onClick={onSubmitClick}
          />
        </ButtonGroup>
      </div>
    </>
  )
}

export default Answers
