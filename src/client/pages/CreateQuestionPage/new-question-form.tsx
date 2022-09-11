import { useCallback } from 'react'
import { Divider, Form, Button, Grid, Checkbox } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import { UseFormReturn } from 'react-hook-form'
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

import { useContext } from './context'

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
}

const NewQuestionForm = ({ form }: Props) => {
  const { t } = useTranslation()

  const {
    currentViewNum,
    currentNumOfAnswers,
    setCurrentViewNum,
    setCurrentNumOfAnswers,
  } = useContext()

  const {
    control,
    register,
    handleSubmit,
    formState: { isSubmitting, isDirty, isValid, errors },
    reset,
  } = form

  if (currentViewNum !== 1) return null

  // const {
  //   text,
  //   answers,
  //   options: { maxSelectable, multipleChoice },
  // } = values

  const onChangeNumOfAnswers = (newNumOfAnswers: number) => {
    setCurrentNumOfAnswers(newNumOfAnswers)
  }

  // const onMultipleChoiceModeChange = (e, { checked }) => {
  //   setFieldValue('options.multipleChoice', checked)
  //   setFieldValue('options.maxSelectable', checked ? MIN_NUM_OF_ANSWERS : 1)
  // }

  // const onMaxSelectableChange = (e, { value }) => {
  //   setFieldValue('options.maxSelectable', value)
  // }

  const handleNumOfAnswersChange = (e, { value }) => {
    // if (value !== currentNumOfAnswers) {
    //   if (multipleChoice && value < values.options.maxSelectable) {
    //     setFieldValue('options.maxSelectable', value)
    //   }
    //   onChangeNumOfAnswers(value)
    // }
    // if (value > currentNumOfAnswers) {
    //   times(value - currentNumOfAnswers, i => {
    //     errors[`answer${currentNumOfAnswers + 1 + i}`] = ''
    //   })
    // } else if (value < currentNumOfAnswers) {
    //   setFieldValue(
    //     'answers',
    //     values.answers.filter((a, i) => i < value)
    //   )
    //   times(currentNumOfAnswers - value, i => {
    //     delete errors[`answer${currentNumOfAnswers - i}`]
    //   })
    // }
  }

  const onAddAnswerClick = e => {
    if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) {
      handleNumOfAnswersChange(e, { value: currentNumOfAnswers + 1 })
    }
  }

  const onRemoveAnswerClick = e => {
    if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) {
      handleNumOfAnswersChange(e, { value: currentNumOfAnswers - 1 })
    }
  }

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
        window.scrollTo(0, 0)
        setCurrentViewNum(2)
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
              <Button
                basic
                floated="right"
                icon="plus"
                size="tiny"
                disabled={currentNumOfAnswers === MAX_NUM_OF_ANSWERS}
                onClick={onAddAnswerClick}
              />
              <Button
                basic
                floated="right"
                icon="minus"
                size="tiny"
                disabled={currentNumOfAnswers === MIN_NUM_OF_ANSWERS}
                onClick={onRemoveAnswerClick}
              />
              <Divider hidden />
              {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => {
                const control = useCallback(() => {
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
                }, [])

                return (
                  <div key={n}>
                    <Form.Input
                      control={control}
                      label={t('createQuestionPage.fields.answerNumber', { n })}
                      // onChange={onAnswerChange(name, errorFieldName)}
                      error={
                        errors[`answers.${n}`]
                          ? { content: errors[`answers.${n}`].message, pointing: 'below' }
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
              {/* <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                <div style={optionCellStyle}>
                  <label style={{ fontSize: '13px', fontWeight: 'bold' }}>
                    {t('createQuestionPage.fields.multipleChoiceMode')}
                  </label>
                  <Form.Field
                    control={Checkbox}
                    name="options.multipleChoice"
                    checked={multipleChoice}
                    onChange={onMultipleChoiceModeChange}
                    toggle
                    style={{ whiteSpace: 'nowrap', marginLeft: '15px' }}
                  />
                </div>
                <div style={optionCellStyle}>
                  <Form.Dropdown
                    name="options.maxSelectable"
                    label={t('createQuestionPage.fields.maxSelectableAnswers')}
                    text={String(maxSelectable)}
                    value={maxSelectable}
                    options={times(currentNumOfAnswers - MIN_NUM_OF_ANSWERS + 1, i => ({
                      value: i + MIN_NUM_OF_ANSWERS,
                      label: i + MIN_NUM_OF_ANSWERS,
                    }))}
                    onChange={onMaxSelectableChange}
                    disabled={
                      !multipleChoice || currentNumOfAnswers <= MIN_NUM_OF_ANSWERS
                    }
                    inline
                    pointing="top right"
                  />
                </div>
              </div> */}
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
