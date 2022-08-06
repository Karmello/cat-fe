import { Formik } from 'formik'
import {
  Divider,
  Form,
  Checkbox,
  Segment,
  Button,
  Header,
  ButtonGroup,
} from 'semantic-ui-react'

import { QuestionSubmitFormValues } from 'client/utils'
import { createAnswerRequest, updateAnswerRequest } from 'client/http'
import { useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

import initialValues from './initial-values'

const SubmitForm = () => {
  const { currentQuestion, isInReanswerMode, setIsInReanswerMode, setIsSubmitting } =
    useCurrentQuestionContext()

  const onSubmit = (
    values: QuestionSubmitFormValues,
    { resetForm }
  ): Promise<unknown> => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    if (isInReanswerMode) {
      const onReqEnd = () => {
        setIsSubmitting(false)
        setIsInReanswerMode(false)
        resetForm()
      }
      setIsSubmitting(true)
      updateAnswerRequest(currentQuestion, values).then(onReqEnd, onReqEnd)
    } else {
      const onReqEnd = () => {
        setIsSubmitting(false)
        resetForm()
      }
      setIsSubmitting(true)
      createAnswerRequest(currentQuestion, values).then(onReqEnd, onReqEnd)
    }
  }

  const onCancelClick = () => setIsInReanswerMode(false)

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({
        values,
        isSubmitting,
        isValid,
        dirty,
        setFieldValue,
        handleSubmit,
        resetForm,
      }) => {
        const onSubmitClick = () => {
          if (!isSubmitting) handleSubmit()
        }
        const onClearClick = () => {
          if (!isSubmitting) resetForm()
        }

        const {
          options: { multipleChoice, maxSelectable },
          answers,
        } = currentQuestion

        return (
          <>
            <Segment basic>
              {multipleChoice && maxSelectable < answers.length && (
                <>
                  <Header
                    as="h5"
                    color="blue"
                    content={dict.forms.questionSubmitForm.maxSelectableInfo(
                      maxSelectable
                    )}
                  />
                  <Divider hidden />
                </>
              )}
              <Form loading={isSubmitting}>
                {answers.map((answer, i) => {
                  const name = multipleChoice ? `answers[${i}].selected` : 'answer'
                  const onAnswerChange = (e, { value }) => {
                    if (multipleChoice) {
                      const numOfSelected = values.answers.filter(
                        item => item.selected
                      ).length
                      setFieldValue(
                        name,
                        numOfSelected < maxSelectable
                          ? !values.answers[i].selected
                          : false
                      )
                    } else {
                      setFieldValue(name, value)
                    }
                  }

                  return (
                    <div
                      key={currentQuestion._id.toString() + '_' + i}
                      style={{ marginBottom: i < answers.length - 1 ? '10px' : '0' }}
                    >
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
                    </div>
                  )
                })}
              </Form>
            </Segment>
            <Divider section />
            <div style={{ textAlign: 'right' }}>
              <ButtonGroup>
                {isInReanswerMode && (
                  <Button content={dict.modals.buttons.cancel} onClick={onCancelClick} />
                )}
                <Button
                  id="submit-form-clear-btn"
                  content={dict.modals.buttons.clear}
                  disabled={!isValid || !dirty}
                  onClick={onClearClick}
                />
                <Button
                  positive
                  type="submit"
                  labelPosition="right"
                  icon="checkmark"
                  content={dict.modals.buttons.answer}
                  disabled={!isValid || !dirty}
                  loading={isSubmitting}
                  onClick={onSubmitClick}
                />
              </ButtonGroup>
            </div>
          </>
        )
      }}
    </Formik>
  )
}

export default SubmitForm
