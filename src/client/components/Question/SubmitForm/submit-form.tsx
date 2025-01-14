/* eslint-disable indent */
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, Controller, UseFormReset } from 'react-hook-form'
import values from 'lodash/values'
import times from 'lodash/times'

import { IQuestion, QuestionType } from 'cat-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { getSubmitQuestionInitialValues } from 'client/services'
import { AppButton, AppDivider, AppGroup } from 'client/ui-building-blocks'
import { Form } from 'client/semantic-imports'

import AnswersListItem from '../AnswersListItem/answers-list-item'

type Props = {
  question: IQuestion
  isFetchingQuestion: boolean
  isCreatingAnswer: boolean
  isSubmitting: boolean
  onSubmit: (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ) => Promise<unknown>
  previewMode?: boolean
}

const SubmitForm = ({
  question,
  isFetchingQuestion,
  isCreatingAnswer,
  isSubmitting,
  onSubmit,
  previewMode,
}: Props) => {
  const { t } = useTranslation()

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

  const onResetClick = () => {
    reset()
  }

  const { type, options } = question

  const votes = watch('votes')
  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const isAnswerListItemDisabled = isFetchingQuestion || isCreatingAnswer

  const isSubmitBtnDisabled =
    !isSubmitting && (!isValid || !isDirty || selectedAnswersCount === 0)

  const isResetBtnDisabled = isAnswerListItemDisabled || !isValid || !isDirty

  return (
    <>
      <AppDivider size="medium" />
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
                      disabled={isAnswerListItemDisabled}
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
            <AppGroup fullWidth="mobile" alignment="verticalMobile" position="center">
              <AppButton
                text={t('common.buttons.submit')}
                disabled={isSubmitBtnDisabled}
                loading={isSubmitting}
                type="submit"
              />
              <AppButton
                variant="outlined"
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
    </>
  )
}

export default SubmitForm
