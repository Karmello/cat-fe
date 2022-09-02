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
import { isAccountConfirmed } from 'client/hooks/useStoreData'
import { useGetQuestion } from 'client/api'

import initialValues from './initial-values'

type Props = {
  currentQuestion: IQuestion
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  createAnswer: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateAnswer: any
}

const SubmitForm = ({
  currentQuestion,
  isInReanswerMode,
  setIsInReanswerMode,
  createAnswer,
  updateAnswer,
}: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const { refetch: refetchQuestion } = useGetQuestion()

  const onSubmit = (
    values: QuestionSubmitFormValues,
    { resetForm }
  ): Promise<unknown> => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    if (isInReanswerMode) {
      const onReqEnd = () => {
        setIsInReanswerMode(false)
        resetForm()
      }
      return updateAnswer({ formValues: values }).then(() => {
        refetchQuestion().then(onReqEnd, onReqEnd)
      }, onReqEnd)
    } else {
      if (isAccountConfirmed()) {
        const onReqEnd = () => {
          resetForm()
        }
        return createAnswer({ formValues: values }).then(() => {
          refetchQuestion().then(onReqEnd, onReqEnd)
        }, onReqEnd)
      } else {
        dispatch(toggleModal(ModalName.NoAccessModal, true))
        return Promise.reject()
      }
    }
  }

  const onCancelClick = () => setIsInReanswerMode(false)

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
