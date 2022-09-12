import { useEffect, useCallback } from 'react'
import { Divider, Form, Button, Grid, Checkbox } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import { UseFormReturn, Controller } from 'react-hook-form'
import { DevTool } from '@hookform/devtools'
import times from 'lodash/times'

import {
  MAX_NUM_OF_ANSWERS,
  MIN_NUM_OF_ANSWERS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  ANSWER_INPUT_MAX_LENGTH,
} from 'atw-shared/utils'

import { CreateQuestionFormValues } from 'client/utils'

const optionCellStyle = {
  display: 'flex',
  alignItems: 'top',
  height: '40px',
  whiteSpace: 'nowrap',
  paddingLeft: '10px',
  paddingRight: '10px',
} as Record<string, string>

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  onSubmit: () => void
}

const NewQuestionForm = ({ form, onSubmit }: Props) => {
  const { t } = useTranslation()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = form

  const answersCount = watch('answersCount')
  const multipleChoice = watch('options.multipleChoice')

  useEffect(() => {
    const subscription = watch(values => {
      const {
        options: { multipleChoice, maxSelectable },
        answersCount,
      } = values

      if (multipleChoice && answersCount < maxSelectable) {
        setValue('options.maxSelectable', answersCount)
      }
    })
    return () => subscription.unsubscribe()
  }, [watch])

  const onClearBtnClick = () => {
    window.scrollTo(0, 0)
    reset()
  }

  const textInput = useCallback(() => {
    return (
      <input
        {...register('text', {
          required: t('common.validation.required'),
          minLength: {
            value: QUESTION_INPUT_MIN_LENGTH,
            message: t('common.validation.minLength', { min: QUESTION_INPUT_MIN_LENGTH }),
          },
          maxLength: {
            value: QUESTION_INPUT_MAX_LENGTH,
            message: t('common.validation.maxLength', { max: QUESTION_INPUT_MAX_LENGTH }),
          },
        })}
      />
    )
  }, [])

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <Grid columns={2} stackable divided reversed="mobile">
        <Grid.Column width={10}>
          <Grid centered>
            <Grid.Column width="12">
              <Form.Input
                control={textInput}
                label={t('createQuestionPage.fields.yourQuestion')}
                error={
                  errors.text ? { content: errors.text.message, pointing: 'below' } : null
                }
              />
              <Divider hidden />
              <Controller
                control={control}
                name="answersCount"
                render={({ field: { value: answersCount, onChange } }) => {
                  return (
                    <>
                      <Button
                        basic
                        floated="right"
                        icon="plus"
                        size="tiny"
                        disabled={answersCount === MAX_NUM_OF_ANSWERS}
                        onClick={e => {
                          e.preventDefault()
                          onChange({ target: { value: answersCount + 1 } })
                        }}
                      />
                      <Button
                        basic
                        floated="right"
                        icon="minus"
                        size="tiny"
                        disabled={answersCount === MIN_NUM_OF_ANSWERS}
                        onClick={e => {
                          e.preventDefault()
                          onChange({ target: { value: answersCount - 1 } })
                        }}
                      />
                    </>
                  )
                }}
              />
              <Divider hidden />
              {Array.from({ length: answersCount }, (v, i) => i + 1).map(n => {
                const control = () => {
                  return (
                    <input
                      {...register(`answers.${n}` as never, {
                        required: t('common.validation.required'),
                        maxLength: {
                          value: ANSWER_INPUT_MAX_LENGTH,
                          message: t('common.validation.maxLength', {
                            max: ANSWER_INPUT_MAX_LENGTH,
                          }),
                        },
                      })}
                    />
                  )
                }

                return (
                  <div key={n}>
                    <Form.Input
                      control={control}
                      label={t('createQuestionPage.fields.answerNumber', { n })}
                      error={
                        errors[`answers.${n}`]
                          ? {
                              content: errors[`answers.${n}`].message,
                              pointing: 'below',
                            }
                          : null
                      }
                    />
                    <div style={{ marginBottom: 10 }} />
                  </div>
                )
              })}
              <Divider hidden />
            </Grid.Column>
          </Grid>
        </Grid.Column>
        <Grid.Column width={6}>
          <Grid centered>
            <Grid.Column width="14">
              <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                <div style={optionCellStyle}>
                  <label style={{ fontSize: '13px', fontWeight: 'bold' }}>
                    {t('createQuestionPage.fields.multipleChoiceMode')}
                  </label>
                  <Controller
                    control={control}
                    name="options.multipleChoice"
                    rules={{
                      required: t('common.validation.required'),
                    }}
                    render={({ field: { value, onChange } }) => {
                      return (
                        <Form.Field
                          control={Checkbox}
                          name="options.multipleChoice"
                          checked={value}
                          onChange={(e, { checked }) => {
                            setValue(
                              'options.maxSelectable',
                              checked ? MIN_NUM_OF_ANSWERS : 1
                            )
                            onChange({ target: { value: checked } })
                          }}
                          toggle
                          style={{ whiteSpace: 'nowrap', marginLeft: '15px' }}
                        />
                      )
                    }}
                  />
                </div>
                <div style={optionCellStyle}>
                  <Controller
                    control={control}
                    name="options.maxSelectable"
                    rules={{
                      required: t('common.validation.required'),
                    }}
                    render={({ field: { value, onChange } }) => {
                      return (
                        <Form.Dropdown
                          name="options.maxSelectable"
                          label={t('createQuestionPage.fields.maxSelectableAnswers')}
                          text={String(value)}
                          value={value}
                          options={times(answersCount - MIN_NUM_OF_ANSWERS + 1, i => ({
                            value: i + MIN_NUM_OF_ANSWERS,
                            label: i + MIN_NUM_OF_ANSWERS,
                          }))}
                          onChange={(e, { value }) => {
                            onChange({ target: { value } })
                          }}
                          disabled={!multipleChoice || answersCount <= MIN_NUM_OF_ANSWERS}
                          inline
                          pointing="top right"
                        />
                      )
                    }}
                  />
                </div>
              </div>
            </Grid.Column>
          </Grid>
        </Grid.Column>
      </Grid>
      <Divider section />
      <Button.Group floated="right">
        <Button
          basic
          color="blue"
          content={t('common.buttons.clear')}
          onClick={onClearBtnClick}
        />
        <Button type="submit" color="blue" content={t('common.buttons.preview')} />
      </Button.Group>
      <DevTool control={control} placement="top-left" />
    </Form>
  )
}

export default NewQuestionForm
