import { useEffect, useCallback, useMemo } from 'react'
import { Divider, Form, Button, Segment } from 'semantic-ui-react'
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

import { FluidMenu } from 'client/components'
import { CreateQuestionFormValues } from 'client/utils'

import styles from './styles.module.css'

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
    resetField,
    setValue,
    clearErrors,
    watch,
  } = form

  const numOfAnswers = watch('numOfAnswers')
  const exactNumOfVotes = watch('exactNumOfVotes')

  useEffect(() => {
    const subscription = watch(({ numOfAnswers, numOfVotes: { exact } }, { name }) => {
      if (name === 'numOfAnswers') {
        if (exact >= numOfAnswers) {
          setValue('numOfVotes.exact', numOfAnswers - 1)
        }
        for (let n = Number(numOfAnswers) + 1; n <= MAX_NUM_OF_ANSWERS; n++) {
          resetField(`answers.${n}` as never)
        }
      }
    })
    return () => subscription.unsubscribe()
  }, [watch, setValue, errors, clearErrors, resetField])

  const onClearBtnClick = e => {
    e.preventDefault()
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
  }, [register, t])

  const answersInputs = useMemo(() => {
    const inputs = []
    times(MAX_NUM_OF_ANSWERS, i => {
      const validate = i + 1 <= numOfAnswers
      inputs.push(() => {
        return (
          <input
            {...register(`answers.${i + 1}` as never, {
              required: validate ? t('common.validation.required') : false,
              maxLength: {
                value: ANSWER_INPUT_MAX_LENGTH,
                message: t('common.validation.maxLength', {
                  max: ANSWER_INPUT_MAX_LENGTH,
                }),
              },
            })}
          />
        )
      })
    })
    return inputs
  }, [t, register, numOfAnswers])

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <FluidMenu
        customMenuItems={[
          {
            node: (
              <Segment key={0} style={{ padding: 0 }}>
                <Controller
                  control={control}
                  name="numOfAnswers"
                  render={({ field: { value: numOfAnswers, onChange } }) => {
                    return (
                      <div className={styles.numInputContStyle}>
                        <label className={styles.labelStyle}>
                          {t('createQuestionPage.fields.numOfAnswers')}
                        </label>
                        <Form.Input
                          type="number"
                          min={MIN_NUM_OF_ANSWERS}
                          max={MAX_NUM_OF_ANSWERS}
                          value={numOfAnswers}
                          onChange={(e, { value }) => {
                            if (
                              Number(value) < MIN_NUM_OF_ANSWERS ||
                              Number(value) > MAX_NUM_OF_ANSWERS
                            ) {
                              return
                            }
                            onChange({ target: { value } })
                          }}
                          className={styles.numInputStyle}
                        />
                      </div>
                    )
                  }}
                />
              </Segment>
            ),
          },
          {
            node: (
              <Segment key={1} style={{ padding: 0 }}>
                <Controller
                  control={control}
                  name="exactNumOfVotes"
                  render={({ field: { value, onChange } }) => {
                    return (
                      <div className={styles.checkboxContStyle}>
                        <Form.Checkbox
                          label={
                            <label
                              className={styles.labelStyle}
                              style={{ lineHeight: '18px' }}
                            >
                              {t('createQuestionPage.fields.exactNumOfVotes')}
                            </label>
                          }
                          checked={value}
                          onChange={(e, { checked }) => {
                            onChange({ target: { value: checked } })
                          }}
                        />
                      </div>
                    )
                  }}
                />
              </Segment>
            ),
          },
          {
            node: (
              <div key={2}>
                <Segment
                  disabled={Number(numOfAnswers) === MIN_NUM_OF_ANSWERS}
                  style={{ padding: 0 }}
                >
                  <Controller
                    control={control}
                    name="numOfVotes.exact"
                    render={({ field: { value, onChange } }) => {
                      return (
                        <div className={styles.numInputContStyle}>
                          <label className={styles.labelStyle}>
                            {t('createQuestionPage.fields.numOfVotes')}
                          </label>
                          <Form.Input
                            type="number"
                            value={value}
                            min={1}
                            max={Number(numOfAnswers) - 1}
                            disabled={Number(numOfAnswers) === MIN_NUM_OF_ANSWERS}
                            onChange={(e, { value }) => {
                              if (Number(value) < 1 || Number(value) > numOfAnswers - 1) {
                                return
                              }
                              onChange({ target: { value } })
                            }}
                            className={styles.numInputStyle}
                          />
                        </div>
                      )
                    }}
                  />
                </Segment>
              </div>
            ),
            hide: !exactNumOfVotes,
          },
          {
            node: (
              <div key={3}>
                <Segment style={{ padding: 0 }}>
                  <div className={styles.numInputContStyle}>
                    <label className={styles.labelStyle}>
                      {t('createQuestionPage.fields.rangeOfVotes')}
                    </label>
                    <div className={styles.rangeInputsContStyle}>
                      <Controller
                        control={control}
                        name="numOfVotes.min"
                        render={({ field: { value: answersCount, onChange } }) => {
                          return (
                            <Form.Input
                              type="number"
                              min={MIN_NUM_OF_ANSWERS}
                              max={MAX_NUM_OF_ANSWERS}
                              value={answersCount}
                              onChange={(e, { value }) => {
                                onChange({ target: { value } })
                              }}
                              className={styles.numInputStyle}
                            />
                          )
                        }}
                      />
                      <Controller
                        control={control}
                        name="numOfVotes.max"
                        render={({ field: { value: answersCount, onChange } }) => {
                          return (
                            <Form.Input
                              type="number"
                              min={MIN_NUM_OF_ANSWERS}
                              max={MAX_NUM_OF_ANSWERS}
                              value={answersCount}
                              onChange={(e, { value }) => {
                                onChange({ target: { value } })
                              }}
                              className={styles.numInputStyle}
                            />
                          )
                        }}
                      />
                    </div>
                  </div>
                </Segment>
              </div>
            ),
            hide: exactNumOfVotes,
          },
        ]}
      >
        <>
          <div style={{ textAlign: 'right' }}>
            <Button.Group>
              <Button
                basic
                color="blue"
                content={t('common.buttons.clear')}
                onClick={onClearBtnClick}
              />
              <Button type="submit" color="blue" content={t('common.buttons.preview')} />
            </Button.Group>
          </div>
          <Divider section />
          <div style={{ maxWidth: 500, margin: '0 auto', paddingTop: 25 }}>
            <Form.Input
              control={textInput}
              label={t('createQuestionPage.fields.yourQuestion')}
              error={
                errors.text ? { content: errors.text.message, pointing: 'below' } : null
              }
            />
            <Divider hidden />
            {answersInputs.map((control, i) => {
              return (
                <div key={i}>
                  <Form.Input
                    control={control}
                    label={t('createQuestionPage.fields.answerNumber', { n: i + 1 })}
                    disabled={i + 1 > numOfAnswers}
                    error={
                      errors.answers?.[i + 1]
                        ? {
                            content: errors.answers[i + 1].message,
                            pointing: 'below',
                          }
                        : null
                    }
                  />
                  <div style={{ marginBottom: 10 }} />
                </div>
              )
            })}
          </div>
          <DevTool control={control} placement="top-left" />
        </>
      </FluidMenu>
    </Form>
  )
}

export default NewQuestionForm
