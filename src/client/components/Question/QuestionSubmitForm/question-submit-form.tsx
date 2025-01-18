/* eslint-disable indent */
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, Controller, UseFormReset } from 'react-hook-form'
import values from 'lodash/values'
import times from 'lodash/times'

import { IQuestion, QuestionType } from 'cat-shared/utils'
import { Form } from 'client/semantic-imports'
import { AppButton, AppDivider, AppGroup } from 'client/ui-building-blocks'
import { QuestionSubmitFormValues } from 'client/utils'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { useCreateAnswer } from 'client/api'

import {
  getSubmitQuestionInitialValues,
  isAccountConfirmed,
  getAccountStatus,
  displaySnackBar,
} from 'client/services'

import AnswersListItem from '../QuestionAnswersListItem/question-answers-list-item'

type Props = {
  question: IQuestion
  isLoading?: boolean
  previewMode?: boolean
  onSubmitSuccess?: () => void
}

export const QuestionSubmitForm = ({
  question,
  isLoading = false,
  previewMode,
  onSubmitSuccess = null,
}: Props) => {
  const { t } = useTranslation()

  const { authUser } = useAppContext()
  const { toggleNoAccessModal, toggleQuestionModal } = useModalDialogContext()

  const { mutateAsync: createAnswer } = useCreateAnswer()

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
    reset,
    watch,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      votes: {},
    },
  })

  useEffect(() => {
    const values = getSubmitQuestionInitialValues(question)
    reset(values)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question._id])

  // onSubmit handler
  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isLoading) return

    if (isAccountConfirmed(getAccountStatus(authUser))) {
      if (!values(formValues.votes).some(selected => selected)) return

      const onSuccess = () => {
        reset()
        onSubmitSuccess?.()
      }

      const onError = err => {
        if (err?.msg) {
          toggleQuestionModal(false)
          displaySnackBar(err.msg)
        }
      }

      return createAnswer({ questionId: question._id.toString(), formValues })
        .then(onSuccess)
        .catch(onError)
    } else {
      toggleNoAccessModal(true)
    }
  }

  const onResetClick = () => {
    reset()
  }

  const { type, options } = question

  const votes = watch('votes')
  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const isSubmitBtnDisabled =
    !isLoading && (!isValid || !isDirty || selectedAnswersCount === 0)

  const isResetBtnDisabled = isLoading || !isValid || !isDirty

  return (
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
                    if (type === QuestionType.SingleChoice) {
                      times(question.options.length, i => {
                        votes[i] = false
                      })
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
                    key={question._id?.toString() + '_' + i}
                    last={i === options.length - 1}
                    disabled={isLoading}
                    marked={Boolean(votes[i])}
                    editMode
                    highlightOnHover
                    content={answer}
                    checkBox={{
                      value: i,
                      checked: Boolean(votes[i]),
                    }}
                    onClick={onClick}
                  />
                )
              })}
            </>
          )
        }}
      />
      {!previewMode && (
        <>
          <AppDivider size="small" />
          <AppGroup fullWidth="mobile" position="center" alignment="verticalMobile">
            <AppButton
              variant="info"
              text={t('common.buttons.submit')}
              disabled={isSubmitBtnDisabled}
              loading={isLoading}
              type="submit"
            />
            <AppButton
              variant="blank"
              text={t('common.buttons.reset')}
              disabled={isResetBtnDisabled}
              onClick={onResetClick}
              type="reset"
              id="submit-form-reset-btn"
            />
          </AppGroup>
          <AppDivider size="large" />
        </>
      )}
    </Form>
  )
}
