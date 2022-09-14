import { useTranslation } from 'react-i18next'
import { useForm, UseFormReset, Controller } from 'react-hook-form'
import { Divider, Form, Segment, Button, Header, ButtonGroup } from 'semantic-ui-react'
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
  } = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const onCancelClick = () => {
    setIsInReanswerMode(false)
  }

  const onResetClick = () => {
    if (!isSubmitting) reset()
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
                      if (!multipleChoice) {
                        Object.keys(votes).forEach(key => {
                          votes[key] = false
                        })
                        votes[i] = true
                      } else {
                        if (!votes[i]) {
                          const selectedCount = values(votes).filter(
                            selected => selected
                          ).length
                          if (selectedCount < maxSelectable) {
                            votes[i] = !votes[i]
                          }
                        } else {
                          votes[i] = !votes[i]
                        }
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
                            radio={!multipleChoice}
                            onClick={onClick}
                          />
                          <label
                            style={{
                              cursor: 'pointer',
                              lineHeight: '22px',
                              marginLeft: 15,
                            }}
                            onClick={onClick}
                          >
                            <b>
                              <i>{answer}</i>
                            </b>
                          </label>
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
                disabled={!isValid || !isDirty}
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
