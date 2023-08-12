/* eslint-disable indent */
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useForm, UseFormReset, Controller } from 'react-hook-form'
import { Divider, Form, Segment, Button, Header, Icon } from 'semantic-ui-react'
import values from 'lodash/values'

import { ModalName, QuestionSubmitFormValues, State } from 'client/utils'
import { useCreateAnswer, useGetQuestion, useUpdateAnswer } from 'client/api'
import { useQuestionContext } from 'client/hooks'

import {
  displaySnackBar,
  getSubmitQuestionInitialValues,
  isAccountConfirmed,
} from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './submit-form.module.scss'
import { toggleModal } from 'client/store/actions'
import { useSelector } from 'react-redux'
import { isEmpty } from 'lodash'

const SubmitForm = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const { accountStatus } = useSelector((state: State) => state.app)

  const { currentQuestion, isInReanswerMode, setIsInReanswerMode } = useQuestionContext()

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer()
  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: currentQuestion?._id.toString(),
  })

  const isLoading = isCreatingAnswer || isUpdatingAnswer

  const defaultValues = getSubmitQuestionInitialValues(
    isInReanswerMode ? currentQuestion : null
  )

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
    reset,
    watch,
  } = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const votes = watch('votes')

  useEffect(() => {
    reset()
  }, [currentQuestion._id, reset])

  const {
    options,
    selectableOptions: { exact, range },
  } = currentQuestion

  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const missingAnswersNo = exact
    ? exact - selectedAnswersCount
    : range.min - selectedAnswersCount

  const onCancelClick = () => {
    setIsInReanswerMode(false)
  }

  const onResetClick = () => {
    if (!isLoading) reset()
  }

  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isAccountConfirmed(accountStatus)) {
      if (!values(formValues.votes).some(selected => selected)) return

      if (!isInReanswerMode) {
        return createAnswer({ question: currentQuestion, formValues })
          .then(() => {
            refetchQuestion().then(
              () => reset(),
              () => reset()
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      } else {
        return updateAnswer({ question: currentQuestion, formValues })
          .then(() => {
            refetchQuestion().then(
              () => {
                reset()
                setIsInReanswerMode(false)
              },
              () => {
                reset()
                setIsInReanswerMode(false)
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      }
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

  if (
    currentQuestion?.answeredStats &&
    !isEmpty(currentQuestion.answeredStats) &&
    !isInReanswerMode
  ) {
    return null
  }

  return (
    <Segment basic>
      <>
        <div className={styles.numOfAnswersInfoSection}>
          <div>
            <Header
              as="h5"
              content={
                exact
                  ? t('common.question.selectExactly', { count: exact })
                  : t('common.question.selectBetween', {
                      min: range.min,
                      max: range.max,
                    })
              }
              className={globalStyles.text}
            />
          </div>
          <div>
            {missingAnswersNo <= 0 && (
              <Icon name="check" color="green" className={styles.numOfAnswersIcon} />
            )}
          </div>
        </div>
        <Divider hidden />
      </>
      <Form
        onSubmit={handleSubmit(data => {
          return onSubmit(data, reset)
        })}
      >
        <Controller
          control={control}
          name="votes"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { value: votes, onChange } }) => {
            return (
              <>
                {options.map((answer, i) => {
                  const onClick = () => {
                    // selecting not selected
                    if (!votes[i]) {
                      const selectedCount = values(votes).filter(
                        selected => selected
                      ).length
                      if (
                        (exact && selectedCount === exact) ||
                        (!exact && selectedCount === range.max)
                      ) {
                        const lastSelectedIndex = values(votes).lastIndexOf(true)
                        if (lastSelectedIndex !== -1) {
                          votes[lastSelectedIndex] = false
                        }
                      }
                      votes[i] = true

                      // deselecting
                    } else {
                      votes[i] = false
                    }
                    onChange({ target: { value: votes } })
                  }

                  return (
                    <div
                      key={currentQuestion._id.toString() + '_' + i}
                      style={{
                        marginBottom: i < options.length - 1 ? '10px' : '0',
                      }}
                    >
                      <div className={styles.answerParagraphContainer}>
                        <Form.Checkbox
                          value={i}
                          checked={Boolean(votes[i])}
                          disabled={isLoading}
                          onClick={onClick}
                        />
                        <span>
                          <Header
                            as="h4"
                            className={styles.answerParagraphText}
                            onClick={onClick}
                          >
                            {answer}
                          </Header>
                        </span>
                      </div>
                    </div>
                  )
                })}
              </>
            )
          }}
        />
        <Divider hidden section />
        <div className={globalStyles.centered}>
          <Button
            type="submit"
            content={t('common.buttons.vote')}
            disabled={!isValid || !isDirty || missingAnswersNo > 0}
            loading={isLoading}
            className={globalStyles.primaryBtn}
          />
          <Button
            id="submit-form-reset-btn"
            type="reset"
            content={t('common.buttons.reset')}
            disabled={isLoading || !isValid || !isDirty}
            onClick={onResetClick}
            className={globalStyles.secondaryBtn}
          />
          {isInReanswerMode && (
            <Button
              className={globalStyles.secondaryBtn}
              content={t('common.buttons.cancel')}
              onClick={onCancelClick}
            />
          )}
        </div>
      </Form>
    </Segment>
  )
}

export default SubmitForm
