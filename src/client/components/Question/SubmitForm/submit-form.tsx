/* eslint-disable indent */
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, UseFormReset, Controller } from 'react-hook-form'
import { Divider, Form, Button } from 'semantic-ui-react'
import values from 'lodash/values'

import { IQuestion } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { useCreateAnswer, useGetQuestion, useUpdateAnswer } from 'client/api'
import { useAppContext, useModalDialogContext } from 'client/hooks'

import {
  displaySnackBar,
  getAccountStatus,
  getSubmitQuestionInitialValues,
  isAccountConfirmed,
} from 'client/services'

import NumOfAnswersInfo from '../NumOfAnswersInfo/num-of-answers-info'
import AnswersListItem from '../AnswersListItem/answers-list-item'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  question: IQuestion
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  isDisabled: boolean
}

const SubmitForm = ({
  question,
  isInReanswerMode,
  setIsInReanswerMode,
  isDisabled,
}: Props) => {
  const { t } = useTranslation()

  const { toggleNoAccessModal, toggleQuestionModal } = useModalDialogContext()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer()
  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const { refetch: refetchQuestion, isFetching: isFetchingQuestion } = useGetQuestion({
    questionId: question?._id.toString(),
  })

  const defaultValues = getSubmitQuestionInitialValues(isInReanswerMode ? question : null)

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
    if (isDisabled) {
      reset({ votes: {} })
    } else {
      reset()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question?._id, isDisabled])

  const {
    options,
    selectableOptions: { exact, range },
  } = question

  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const missingAnswersNo = exact
    ? exact - selectedAnswersCount
    : range.min - selectedAnswersCount

  const onCancelClick = () => {
    setIsInReanswerMode(false)
  }

  const onResetClick = () => {
    reset()
  }

  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isAccountConfirmed(accountStatus)) {
      if (!values(formValues.votes).some(selected => selected)) return

      if (!isInReanswerMode) {
        return createAnswer({ question, formValues })
          .then(() => {
            refetchQuestion().then(
              () => {
                reset()
              },
              () => {
                reset()
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              toggleQuestionModal(false)
              displaySnackBar(err.msg)
            }
          })
      } else {
        return updateAnswer({ question, formValues })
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
              toggleQuestionModal(false)
              displaySnackBar(err.msg)
            }
          })
      }
    } else {
      toggleNoAccessModal(true)
    }
  }

  const disabled =
    isDisabled || isFetchingQuestion || isCreatingAnswer || isUpdatingAnswer

  return (
    <>
      <NumOfAnswersInfo question={question} missingAnswersNo={missingAnswersNo} />
      <Divider hidden />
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
                    <AnswersListItem
                      key={question._id.toString() + '_' + i}
                      index={i}
                      disabled={disabled}
                      isLast={i === options.length - 1}
                      leftCell={{
                        checkBox: {
                          value: i,
                          checked: Boolean(votes[i]),
                          onClick,
                        },
                      }}
                      middleCell={{
                        header: {
                          content: answer,
                          onClick,
                        },
                      }}
                    />
                  )
                })}
              </>
            )
          }}
        />
        <Divider hidden />
        <div className={globalStyles.centered}>
          <Button
            type="submit"
            content={t('common.buttons.vote')}
            disabled={
              !isFetchingQuestion && (!isValid || !isDirty || missingAnswersNo > 0)
            }
            loading={isCreatingAnswer || isUpdatingAnswer || isFetchingQuestion}
            className={globalStyles.primaryBtn}
          />
          <Button
            id="submit-form-reset-btn"
            type="reset"
            content={t('common.buttons.reset')}
            disabled={!isValid || !isDirty || disabled}
            onClick={onResetClick}
            className={globalStyles.secondaryBtn}
          />
          {isInReanswerMode && (
            <Button
              className={globalStyles.secondaryBtn}
              content={t('common.buttons.cancel')}
              disabled={disabled}
              onClick={onCancelClick}
            />
          )}
        </div>
      </Form>
      <Divider section hidden />
    </>
  )
}

export default SubmitForm
