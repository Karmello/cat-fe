/* eslint-disable indent */
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, Controller, UseFormReset } from 'react-hook-form'
import { Divider, Form, Button } from 'client/semantic-imports'
import values from 'lodash/values'

import { IQuestion, QuestionType } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { getSubmitQuestionInitialValues } from 'client/services'
import { useModalDialogContext } from 'client/hooks'
import { fixScrollPosition } from 'client/helpers'

import NumOfAnswersInfo from '../NumOfAnswersInfo/num-of-answers-info'
import AnswersListItem from '../AnswersListItem/answers-list-item'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  question: IQuestion
  isFetchingQuestion: boolean
  isCreatingAnswer: boolean
  isUpdatingAnswer: boolean
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  isSubmitting: boolean
  setIsSubmitting: (isSubmitting: boolean) => void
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
  isUpdatingAnswer,
  isInReanswerMode,
  setIsInReanswerMode,
  isSubmitting,
  setIsSubmitting,
  onSubmit,
  previewMode,
}: Props) => {
  const { t } = useTranslation()

  const { showQuestionModal } = useModalDialogContext()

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

  const onCancelClick = () => {
    setIsInReanswerMode(false)
    fixScrollPosition(showQuestionModal)
  }

  const onResetClick = () => {
    reset()
  }

  const {
    options,
    selectableOptions: { exact, range },
  } = question

  const votes = watch('votes')
  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const missingAnswersNo = exact
    ? exact - selectedAnswersCount
    : range.min - selectedAnswersCount

  const isAnswerListItemDisabled =
    isFetchingQuestion || isCreatingAnswer || isUpdatingAnswer

  const isSubmitBtnDisabled =
    !isSubmitting && (!isValid || !isDirty || missingAnswersNo > 0)

  const isResetBtnDisabled = isAnswerListItemDisabled || !isValid || !isDirty

  return (
    <>
      <NumOfAnswersInfo question={question} missingAnswersNo={missingAnswersNo} />
      <Divider hidden />
      <Form
        onSubmit={handleSubmit(data => {
          setIsSubmitting(true)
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
                      key={question._id?.toString() + '_' + i}
                      ranking={question.type === QuestionType.Rating}
                      index={i}
                      last={i === options.length - 1}
                      disabled={isAnswerListItemDisabled}
                      marked={Boolean(votes[i])}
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
        <Divider hidden section />
        {!previewMode && (
          <div className={globalStyles.centered}>
            {isInReanswerMode && (
              <Button
                className={globalStyles.secondaryBtn}
                content={t('common.buttons.cancel')}
                disabled={isAnswerListItemDisabled}
                onClick={onCancelClick}
              />
            )}
            <Button
              id="submit-form-reset-btn"
              type="reset"
              content={t('common.buttons.reset')}
              disabled={isResetBtnDisabled}
              onClick={onResetClick}
              className={globalStyles.secondaryBtn}
            />
            <Button
              type="submit"
              content={t('common.buttons.vote')}
              disabled={isSubmitBtnDisabled}
              loading={isSubmitting}
              className={globalStyles.primaryBtn}
            />
          </div>
        )}
      </Form>
    </>
  )
}

export default SubmitForm
