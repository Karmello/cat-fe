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
  }, [watch, setValue])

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
      const validationRules = {
        required: t('common.validation.required'),
        maxLength: {
          value: ANSWER_INPUT_MAX_LENGTH,
          message: t('common.validation.maxLength', {
            max: ANSWER_INPUT_MAX_LENGTH,
          }),
        },
      }
      inputs.push(() => (
        <input
          {...register(
            `answers.${i + 1}` as never,
            i + 1 <= answersCount ? validationRules : {}
          )}
        />
      ))
    })
    return inputs
  }, [register, t, answersCount])

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <FluidMenu
        menuNodes={[
          <Controller
            key={0}
            control={control}
            name="options.multipleChoice"
            render={({ field: { value, onChange } }) => {
              return (
                <Segment style={{ height: '55px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      position: 'relative',
                      top: '3px',
                    }}
                  >
                    <Form.Checkbox
                      label={
                        <label style={{ fontSize: '13px', fontWeight: 'bold' }}>
                          {t('createQuestionPage.fields.multipleChoiceMode')}
                        </label>
                      }
                      name="options.multipleChoice"
                      checked={value}
                      onChange={(e, { checked }) => {
                        setValue(
                          'options.maxSelectable',
                          checked ? MIN_NUM_OF_ANSWERS : 1
                        )
                        onChange({ target: { value: checked } })
                      }}
                      style={{ whiteSpace: 'nowrap' }}
                    />
                  </div>
                </Segment>
              )
            }}
          />,
          <Controller
            key={1}
            control={control}
            name="answersCount"
            render={({ field: { value: answersCount, onChange } }) => {
              return (
                <Segment style={{ height: '55px', padding: '7px 15px 7px 15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <label
                      style={{
                        fontSize: '13px',
                        fontWeight: 'bold',
                        paddingRight: '15px',
                        lineHeight: '14px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {t('createQuestionPage.fields.numOfAnswers')}
                    </label>
                    <Form.Input
                      type="number"
                      min={MIN_NUM_OF_ANSWERS}
                      max={MAX_NUM_OF_ANSWERS}
                      name="answersCount"
                      value={answersCount}
                      // options={times(MAX_NUM_OF_ANSWERS - 1, i => ({
                      //   value: i + 2,
                      //   label: i + 2,
                      // }))}
                      onChange={(e, { value }) => {
                        onChange({ target: { value } })
                      }}
                      style={{ width: '65px' }}
                    />
                  </div>
                </Segment>
              )
            }}
          />,
          <Controller
            key={2}
            control={control}
            name="options.maxSelectable"
            render={({ field: { value, onChange } }) => {
              return (
                <Segment
                  disabled={!multipleChoice || answersCount <= MIN_NUM_OF_ANSWERS}
                  style={{ height: '55px', padding: '7px 15px 7px 15px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <label
                      style={{
                        fontSize: '13px',
                        fontWeight: 'bold',
                        paddingRight: '15px',
                        lineHeight: '14px',
                      }}
                    >
                      {t('createQuestionPage.fields.maxSelectableAnswers')}
                    </label>
                    <Form.Input
                      type="number"
                      name="options.maxSelectable"
                      value={value}
                      // options={times(answersCount - MIN_NUM_OF_ANSWERS + 1, i => ({
                      //   value: i + MIN_NUM_OF_ANSWERS,
                      //   label: i + MIN_NUM_OF_ANSWERS,
                      // }))}
                      onChange={(e, { value }) => {
                        onChange({ target: { value } })
                      }}
                      disabled={!multipleChoice || answersCount <= MIN_NUM_OF_ANSWERS}
                      style={{ width: '65px' }}
                    />
                  </div>
                </Segment>
              )
            }}
          />,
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
                    disabled={i + 1 > answersCount}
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
