import { Formik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'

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
import { QuestionSubmitFormValues, ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useCurrentQuestionContext } from 'client/hooks'
import { isAccountConfirmed } from 'client/hooks/useStoreData'
import { useCreateAnswer, useUpdateAnswer, useGetQuestion } from 'client/api'

import initialValues from './initial-values'

type Props = {
  currentQuestion: IQuestion
}

const SubmitForm = ({ currentQuestion }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const { mutateAsync: createAnswer } = useCreateAnswer(currentQuestion)
  const { mutateAsync: updateAnswer } = useUpdateAnswer(currentQuestion)
  const { refetch: refetchQuestion } = useGetQuestion()

  const { isInReanswerMode, setIsInReanswerMode, setIsSubmitting } =
    useCurrentQuestionContext()

  const onSubmit = (
    values: QuestionSubmitFormValues,
    { resetForm }
  ): Promise<unknown> => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    if (isInReanswerMode) {
      setIsSubmitting(true)
      const onReqEnd = () => {
        setIsInReanswerMode(false)
        setIsSubmitting(false)
        resetForm()
      }
      updateAnswer({ formValues: values }).then(() => {
        refetchQuestion().then(onReqEnd, onReqEnd)
      }, onReqEnd)
    } else {
      if (isAccountConfirmed()) {
        setIsSubmitting(true)
        const onReqEnd = () => {
          resetForm()
          setIsSubmitting(false)
        }
        createAnswer({ formValues: values }).then(() => {
          refetchQuestion().then(onReqEnd, onReqEnd)
        }, onReqEnd)
      } else {
        dispatch(toggleModal(ModalName.NoAccessModal, true))
      }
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
