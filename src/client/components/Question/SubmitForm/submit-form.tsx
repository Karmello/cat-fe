/* eslint-disable indent */
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, UseFormReset, Controller } from 'react-hook-form'
import values from 'lodash/values'
import { Divider, Form, Segment, Button, Header, Icon } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { getSubmitQuestionInitialValues } from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './submit-form.module.scss'

type Props = {
  question: IQuestion
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  onSubmit: (
    values: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ) => void
  isLoading: boolean
}

const SubmitForm = ({
  question,
  isInReanswerMode,
  setIsInReanswerMode,
  onSubmit,
  isLoading,
}: Props) => {
  const { t } = useTranslation()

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
    reset()
  }, [question._id, reset])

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
    if (!isLoading) reset()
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
                      key={question._id.toString() + '_' + i}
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
