import { Formik, FormikHelpers } from 'formik'
import { useTranslation } from 'react-i18next'

import {
  Divider,
  Form,
  Checkbox,
  Segment,
  Button,
  Header,
  ButtonGroup,
} from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'

import getInitialValues from './initial-values'

type Props = {
  question: IQuestion
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  onSubmit: (
    values: QuestionSubmitFormValues,
    formikHelpers: FormikHelpers<QuestionSubmitFormValues>
  ) => void
}

const SubmitForm = ({
  question,
  isInReanswerMode,
  setIsInReanswerMode,
  onSubmit,
}: Props) => {
  const { t } = useTranslation()

  const initialValues = getInitialValues(isInReanswerMode ? question : null)

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({
        values,
        isValid,
        dirty,
        setFieldValue,
        handleSubmit,
        resetForm,
        isSubmitting,
      }) => {
        const onCancelClick = () => {
          setIsInReanswerMode(false)
        }

        const onClearClick = () => {
          if (!isSubmitting) resetForm()
        }

        const onSubmitClick = () => {
          if (!isSubmitting) handleSubmit()
        }

        const {
          options: { multipleChoice, maxSelectable },
          answers,
        } = question

        return (
          <>
            <Segment basic>
              {multipleChoice && maxSelectable < answers.length && (
                <>
                  <Header
                    as="h5"
                    color="blue"
                    content={t('question.submitForm.maxSelectableInfo', {
                      maxSelectable,
                    })}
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
                      key={question._id.toString() + '_' + i}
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
                  <Button content={t('common.buttons.cancel')} onClick={onCancelClick} />
                )}
                <Button
                  id="submit-form-clear-btn"
                  content={t('common.buttons.clear')}
                  disabled={!isValid || !dirty}
                  onClick={onClearClick}
                />
                <Button
                  positive
                  type="submit"
                  labelPosition="right"
                  icon="checkmark"
                  content={t('common.buttons.answer')}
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
