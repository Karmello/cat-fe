import { useEffect, useCallback, useMemo } from 'react'
import { Divider, Form, Button, Segment, Dropdown } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import { UseFormReturn, Controller } from 'react-hook-form'
import times from 'lodash/times'
import isEmpty from 'lodash/isEmpty'

import {
  MAX_NUM_OF_ANSWERS,
  MIN_NUM_OF_ANSWERS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  QUESTION_MAX_NUM_OF_CATEGORIES,
  ANSWER_INPUT_MAX_LENGTH,
} from 'atw-shared/utils'

import { FluidMenu } from 'client/components'
import { CreateQuestionFormValues } from 'client/utils'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  onSubmit: () => void
  isCreatingQuestion: boolean
  isFetchingCategories: boolean
  categories: { key: string; value: string; text: string }[]
}

const NewQuestionForm = ({
  form,
  onSubmit,
  isCreatingQuestion,
  isFetchingCategories,
  categories,
}: Props) => {
  const { t } = useTranslation()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    resetField,
    setValue,
    clearErrors,
    watch,
  } = form

  const numOfAnswers = watch('numOfAnswers')
  const exactNumOfVotes = watch('exactNumOfVotes')
  const minNumOfVotes = watch('numOfVotes.min')
  const maxNumOfVotes = watch('numOfVotes.max')

  useEffect(() => {
    const subscription = watch(
      ({ numOfAnswers, numOfVotes: { exact, min, max } }, { name }) => {
        if (name === 'numOfAnswers') {
          for (let n = numOfAnswers + 1; n <= MAX_NUM_OF_ANSWERS; n++) {
            resetField(`answers.${n}` as never)
          }
          if (exact >= numOfAnswers) {
            setValue('numOfVotes.exact', numOfAnswers - 1)
          }
          if (max > numOfAnswers) {
            setValue('numOfVotes.max', numOfAnswers)
            if (min >= numOfAnswers) {
              setValue('numOfVotes.min', numOfAnswers - 1)
            }
          }
        }
      }
    )
    return () => subscription.unsubscribe()
  }, [watch, setValue, errors, clearErrors, resetField])

  const onResetBtnClick = e => {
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
        autoComplete="off"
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
            autoComplete="off"
          />
        )
      })
    })
    return inputs
  }, [t, register, numOfAnswers])

  const exactNumOfVotesOptions = Array.from({ length: numOfAnswers - 1 }).map((v, i) => {
    return {
      value: i + 1,
      text: i + 1,
    }
  })

  const minNumOfVotesOptions = Array.from({ length: maxNumOfVotes - 1 }).map((v, i) => {
    return {
      value: i + 1,
      text: i + 1,
    }
  })

  const maxNumOfVotesOptions = Array.from({
    length: numOfAnswers - minNumOfVotes,
  }).map((v, i) => {
    return {
      value: minNumOfVotes + 1 + i,
      text: minNumOfVotes + 1 + i,
    }
  })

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
              <Segment key={0} className={styles.segment}>
                <Controller
                  control={control}
                  name="numOfAnswers"
                  render={({ field: { value: numOfAnswers, onChange } }) => {
                    return (
                      <div className={styles.ctrlContStyle}>
                        <label className={styles.labelStyle}>
                          {t('createQuestionPage.fields.numOfAnswers')}
                        </label>
                        <Button.Group>
                          <Form.Dropdown
                            button
                            compact
                            options={Array.from({
                              length: MAX_NUM_OF_ANSWERS - MIN_NUM_OF_ANSWERS + 1,
                            }).map((v, i) => {
                              return {
                                value: i + MIN_NUM_OF_ANSWERS,
                                text: i + MIN_NUM_OF_ANSWERS,
                              }
                            })}
                            value={numOfAnswers}
                            onChange={(e, { value }) => {
                              onChange({ target: { value: Number(value) } })
                            }}
                            className={styles.dropdown}
                          />
                        </Button.Group>
                      </div>
                    )
                  }}
                />
              </Segment>
            ),
          },
          {
            node: (
              <Segment key={1} className={styles.segment}>
                <Controller
                  control={control}
                  name="exactNumOfVotes"
                  render={({ field: { value, onChange } }) => {
                    return (
                      <div className={styles.ctrlContStyle}>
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
                <Segment className={styles.segment}>
                  <Controller
                    control={control}
                    name="numOfVotes.exact"
                    render={({ field: { value, onChange } }) => {
                      return (
                        <div className={styles.ctrlContStyle}>
                          <label className={styles.labelStyle}>
                            {t('createQuestionPage.fields.numOfVotes')}
                          </label>
                          <Button.Group>
                            <Form.Dropdown
                              button
                              compact
                              options={exactNumOfVotesOptions}
                              value={value}
                              onChange={(e, { value }) => {
                                onChange({ target: { value: Number(value) } })
                              }}
                              disabled={exactNumOfVotesOptions.length < 2}
                              className={styles.dropdown}
                            />
                          </Button.Group>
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
                <Segment className={styles.segment}>
                  <Controller
                    control={control}
                    name="numOfVotes.min"
                    render={({ field: { value: min, onChange } }) => {
                      return (
                        <div className={styles.ctrlContStyle}>
                          <label className={styles.labelStyle}>
                            {t('createQuestionPage.fields.minNumOfVotes')}
                          </label>
                          <Button.Group>
                            <Form.Dropdown
                              button
                              compact
                              options={minNumOfVotesOptions}
                              value={min}
                              onChange={(e, { value }) => {
                                onChange({ target: { value: Number(value) } })
                              }}
                              disabled={minNumOfVotesOptions.length < 2}
                              className={styles.dropdown}
                            />
                          </Button.Group>
                        </div>
                      )
                    }}
                  />
                </Segment>
              </div>
            ),
            hide: exactNumOfVotes,
          },
          {
            node: (
              <div key={4}>
                <Segment className={styles.segment}>
                  <Controller
                    control={control}
                    name="numOfVotes.max"
                    render={({ field: { value: max, onChange } }) => {
                      return (
                        <div className={styles.ctrlContStyle}>
                          <label className={styles.labelStyle}>
                            {t('createQuestionPage.fields.maxNumOfVotes')}
                          </label>
                          <Button.Group>
                            <Form.Dropdown
                              button
                              compact
                              options={maxNumOfVotesOptions}
                              value={max}
                              onChange={(e, { value }) => {
                                onChange({ target: { value: Number(value) } })
                              }}
                              disabled={maxNumOfVotesOptions.length < 2}
                              className={styles.dropdown}
                            />
                          </Button.Group>
                        </div>
                      )
                    }}
                  />
                </Segment>
              </div>
            ),
            hide: exactNumOfVotes,
          },
        ]}
      >
        <>
          <div className={styles.formContainer}>
            <Controller
              control={control}
              name="categories"
              rules={{
                required: t('common.validation.required'),
              }}
              render={({ field: { value, onChange } }) => {
                return (
                  <Form.Dropdown
                    label={t('createQuestionPage.fields.categories.label')}
                    disabled={isFetchingCategories}
                    control={() => (
                      <Dropdown
                        options={categories || []}
                        value={value}
                        onChange={(e, data) => {
                          if (
                            (data.value as string[]).length >
                            QUESTION_MAX_NUM_OF_CATEGORIES
                          )
                            return
                          onChange({ target: { value: data.value } })
                        }}
                        loading={isFetchingCategories}
                        placeholder={t(
                          'createQuestionPage.fields.categories.placeholder'
                        )}
                        noResultsMessage={t(
                          'createQuestionPage.fields.categories.noResultsMessage'
                        )}
                        search
                        selection
                        fluid
                        multiple
                        disabled={isCreatingQuestion}
                      />
                    )}
                    error={
                      errors.categories
                        ? {
                            content: errors.categories.message,
                            pointing: 'below',
                          }
                        : null
                    }
                  />
                )
              }}
            />
            <Divider hidden />
            <Form.Input
              control={textInput}
              label={t('createQuestionPage.fields.yourQuestion')}
              disabled={isCreatingQuestion}
              error={
                errors.text ? { content: errors.text.message, pointing: 'below' } : null
              }
            />
            <Divider hidden />
            {answersInputs.map((control, i) => {
              if (i + 1 > numOfAnswers) return null
              return (
                <div key={i}>
                  <Form.Input
                    control={control}
                    label={t('createQuestionPage.fields.answerNumber', { n: i + 1 })}
                    disabled={isCreatingQuestion || i + 1 > numOfAnswers}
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
            <Divider section hidden />
            <Button
              type="submit"
              loading={isCreatingQuestion}
              content={t('common.buttons.create')}
              className={globalStyles.primaryBtn}
            />
            <Button
              content={t('common.buttons.reset')}
              disabled={isCreatingQuestion || (!isDirty && isEmpty(errors))}
              onClick={onResetBtnClick}
              className={globalStyles.secondaryBtn}
            />
          </div>
        </>
      </FluidMenu>
    </Form>
  )
}

export default NewQuestionForm
