/* eslint-disable indent */
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, UseFormReset, Controller } from 'react-hook-form'
import {
  Divider,
  Form,
  Segment,
  Button,
  Header,
  ButtonGroup,
  Icon,
} from 'semantic-ui-react'
import values from 'lodash/values'

import { IQuestion } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { useAppForm } from 'client/hooks'

type Props = {
  question: IQuestion
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  onSubmit: (
    values: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ) => void
}

const SubmitForm = ({
  question,
  isInReanswerMode,
  setIsInReanswerMode,
  onSubmit,
}: Props) => {
  const { t } = useTranslation()
  const { getSubmitQuestionInitialValues } = useAppForm()

  const defaultValues = getSubmitQuestionInitialValues(isInReanswerMode ? question : null)

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty, isValid },
    reset,
    watch,
  } = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const votes = watch('votes')

  useEffect(() => {
    const subscription = watch(() => null)
    return () => subscription.unsubscribe()
  }, [watch])

  const {
    answers,
    numOfVotes: { exact, range },
  } = question

  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const missingAnswersNo = exact
    ? exact - selectedAnswersCount
    : range.min - selectedAnswersCount

  const onCancelClick = () => {
    setIsInReanswerMode(false)
  }

  const onResetClick = () => {
    if (!isSubmitting) reset()
  }

  return (
    <>
      <Segment basic>
        <>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              height: '20px',
            }}
          >
            <div>
              <Header
                as="h5"
                color="blue"
                content={
                  exact
                    ? t('common.question.selectExactly', { count: exact })
                    : t('common.question.selectBetween', {
                        min: range.min,
                        max: range.max,
                      })
                }
              />
            </div>
            <div style={{ marginLeft: 5 }}>
              {missingAnswersNo > 0 ? (
                <Header
                  as="h5"
                  color="red"
                  content={t('common.question.stillMissing', {
                    no: missingAnswersNo,
                  })}
                />
              ) : (
                <Icon
                  name="check"
                  color="green"
                  style={{ position: 'relative', top: '1px' }}
                />
              )}
            </div>
          </div>
          <Divider hidden />
        </>
        <Form
          loading={isSubmitting}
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
                  {answers.map((answer, i) => {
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
                          return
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
                          marginBottom: i < answers.length - 1 ? '10px' : '0',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <Form.Checkbox
                            value={i}
                            checked={Boolean(votes[i])}
                            disabled={isSubmitting}
                            onClick={onClick}
                          />
                          <span>
                            <Header
                              as="h4"
                              style={{
                                cursor: 'pointer',
                                lineHeight: '22px',
                                marginLeft: 15,
                              }}
                              onClick={onClick}
                            >
                              <i>{answer}</i>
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
          <Divider section />
          <div style={{ textAlign: 'right' }}>
            <ButtonGroup>
              {isInReanswerMode && (
                <Button content={t('common.buttons.cancel')} onClick={onCancelClick} />
              )}
              <Button
                id="submit-form-reset-btn"
                type="reset"
                content={t('common.buttons.reset')}
                disabled={!isValid || !isDirty}
                onClick={onResetClick}
              />
              <Button
                positive
                type="submit"
                labelPosition="right"
                icon="checkmark"
                content={t('common.buttons.vote')}
                disabled={!isValid || !isDirty || missingAnswersNo > 0}
                loading={isSubmitting}
              />
            </ButtonGroup>
          </div>
        </Form>
      </Segment>
    </>
  )
}

export default SubmitForm
