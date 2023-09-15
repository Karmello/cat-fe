import { useEffect, useCallback, useMemo } from 'react'
import { Divider, Form, Button, Segment, Dropdown, Message } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import { UseFormReturn, Controller } from 'react-hook-form'
import times from 'lodash/times'
import isEmpty from 'lodash/isEmpty'

import {
  MIN_NUM_OF_QUESTION_OPTIONS,
  MAX_NUM_OF_QUESTION_OPTIONS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  QUESTION_MAX_NUM_OF_CATEGORIES,
  ANSWER_INPUT_MAX_LENGTH,
} from 'atw-shared/utils'

import { FluidMenu } from 'client/ui-building-blocks'
import { CreateQuestionFormValues, DEFAULT_THEME } from 'client/utils'
import { getLocalLastUserConfig } from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './new-question-form.module.scss'

import surveyCreateImgLight from 'src/client/assets/survey-create-light.png'
import surveyCreateImgDark from 'src/client/assets/survey-create-dark.png'

const surveyCreateImg = {
  light: surveyCreateImgLight,
  dark: surveyCreateImgDark,
}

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

  const selectableOptions = watch('selectableOptions')
  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const minNumOfSelectableOptions = watch('numOfSelectableOptions.min')
  const maxNumOfSelectableOptions = watch('numOfSelectableOptions.max')

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  useEffect(() => {
    const subscription = watch(
      ({ selectableOptions, numOfSelectableOptions: { exact, min, max } }, { name }) => {
        if (name === 'selectableOptions') {
          for (let n = selectableOptions + 1; n <= MAX_NUM_OF_QUESTION_OPTIONS; n++) {
            resetField(`options.${n}` as never)
          }
          if (exact >= selectableOptions) {
            setValue('numOfSelectableOptions.exact', selectableOptions - 1)
          }
          if (max > selectableOptions) {
            setValue('numOfSelectableOptions.max', selectableOptions)
            if (min >= selectableOptions) {
              setValue('numOfSelectableOptions.min', selectableOptions - 1)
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
    times(MAX_NUM_OF_QUESTION_OPTIONS, i => {
      const validate = i + 1 <= selectableOptions
      inputs.push(() => {
        return (
          <input
            {...register(`options.${i + 1}` as never, {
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
  }, [t, register, selectableOptions])

  const selectOptions = {
    exactNumOfSelectableOptions: Array.from({ length: selectableOptions - 1 }).map(
      (v, i) => {
        return {
          value: i + 1,
          text: i + 1,
        }
      }
    ),
    minNumOfVotesOptions: Array.from({ length: maxNumOfSelectableOptions - 1 }).map(
      (v, i) => {
        return {
          value: i + 1,
          text: i + 1,
        }
      }
    ),
    maxNumOfVotesOptions: Array.from({
      length: selectableOptions - minNumOfSelectableOptions,
    }).map((v, i) => {
      return {
        value: minNumOfSelectableOptions + 1 + i,
        text: minNumOfSelectableOptions + 1 + i,
      }
    }),
  }

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <FluidMenu
        imageSrc={surveyCreateImg[currentTheme]}
        imageHeight="100px"
        customMenuItems={[
          {
            node: (
              <Segment key={0} className={styles.segment}>
                <Controller
                  control={control}
                  name="selectableOptions"
                  render={({ field: { value: numOfAnswers, onChange } }) => {
                    return (
                      <div className={styles.ctrlContStyle}>
                        <label className={styles.labelStyle}>
                          {t('createQuestionPage.fields.numOfAnswers')}
                        </label>
                        <Form.Dropdown
                          button
                          compact
                          options={Array.from({
                            length:
                              MAX_NUM_OF_QUESTION_OPTIONS -
                              MIN_NUM_OF_QUESTION_OPTIONS +
                              1,
                          }).map((v, i) => {
                            return {
                              value: i + MIN_NUM_OF_QUESTION_OPTIONS,
                              text: i + MIN_NUM_OF_QUESTION_OPTIONS,
                            }
                          })}
                          value={numOfAnswers}
                          onChange={(e, { value }) => {
                            onChange({ target: { value: Number(value) } })
                          }}
                          className={styles.dropdown}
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
              <Segment key={1} className={styles.segment}>
                <Controller
                  control={control}
                  name="exactNumOfSelectableOptions"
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
                <Segment
                  className={styles.segment}
                  disabled={!exactNumOfSelectableOptions}
                >
                  <Controller
                    control={control}
                    name="numOfSelectableOptions.exact"
                    render={({ field: { value, onChange } }) => {
                      return (
                        <div className={styles.ctrlContStyle}>
                          <label className={styles.labelStyle}>
                            {t('createQuestionPage.fields.numOfVotes')}
                          </label>
                          <Form.Dropdown
                            button
                            compact
                            options={selectOptions.exactNumOfSelectableOptions}
                            value={value}
                            onChange={(e, { value }) => {
                              onChange({ target: { value: Number(value) } })
                            }}
                            disabled={!exactNumOfSelectableOptions}
                            className={styles.dropdown}
                          />
                        </div>
                      )
                    }}
                  />
                </Segment>
              </div>
            ),
          },
          {
            node: (
              <div key={3}>
                <Segment
                  className={styles.segment}
                  disabled={exactNumOfSelectableOptions}
                >
                  <Controller
                    control={control}
                    name="numOfSelectableOptions.min"
                    render={({ field: { value: min, onChange } }) => {
                      return (
                        <div className={styles.ctrlContStyle}>
                          <label className={styles.labelStyle}>
                            {t('createQuestionPage.fields.minNumOfVotes')}
                          </label>
                          <Form.Dropdown
                            button
                            compact
                            options={selectOptions.minNumOfVotesOptions}
                            value={min}
                            onChange={(e, { value }) => {
                              onChange({ target: { value: Number(value) } })
                            }}
                            disabled={exactNumOfSelectableOptions}
                            className={styles.dropdown}
                          />
                        </div>
                      )
                    }}
                  />
                </Segment>
              </div>
            ),
          },
          {
            node: (
              <div key={4}>
                <Segment
                  className={styles.segment}
                  disabled={exactNumOfSelectableOptions}
                >
                  <Controller
                    control={control}
                    name="numOfSelectableOptions.max"
                    render={({ field: { value: max, onChange } }) => {
                      return (
                        <div className={styles.ctrlContStyle}>
                          <label className={styles.labelStyle}>
                            {t('createQuestionPage.fields.maxNumOfVotes')}
                          </label>
                          <Form.Dropdown
                            button
                            compact
                            options={selectOptions.maxNumOfVotesOptions}
                            value={max}
                            onChange={(e, { value }) => {
                              onChange({ target: { value: Number(value) } })
                            }}
                            disabled={exactNumOfSelectableOptions}
                            className={styles.dropdown}
                          />
                        </div>
                      )
                    }}
                  />
                </Segment>
              </div>
            ),
          },
          {
            node: (
              <Segment key={5} className={styles.segment}>
                <Controller
                  control={control}
                  name="canBeReanswered"
                  render={({ field: { value, onChange } }) => {
                    return (
                      <div className={styles.ctrlContStyle}>
                        <Form.Checkbox
                          label={
                            <label
                              className={styles.labelStyle}
                              style={{ lineHeight: '18px' }}
                            >
                              {t('createQuestionPage.fields.canBeReanswered')}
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
        ]}
      >
        <div className={styles.formContainer}>
          <Message
            content={t('createQuestionPage.message')}
            className={globalStyles.message}
          />
          <Divider hidden section />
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
                          (data.value as string[]).length > QUESTION_MAX_NUM_OF_CATEGORIES
                        )
                          return
                        onChange({ target: { value: data.value } })
                      }}
                      loading={isFetchingCategories}
                      placeholder={t('createQuestionPage.fields.categories.placeholder')}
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
            if (i + 1 > selectableOptions) return null
            return (
              <div key={i}>
                <Form.Input
                  control={control}
                  label={t('createQuestionPage.fields.answerNumber', { n: i + 1 })}
                  disabled={isCreatingQuestion || i + 1 > selectableOptions}
                  error={
                    errors.options?.[i + 1]
                      ? {
                          content: errors.options[i + 1].message,
                          pointing: 'below',
                        }
                      : null
                  }
                />
                {i < selectableOptions - 1 && <Divider hidden />}
              </div>
            )
          })}
          <Divider section hidden />
          <div className={globalStyles.centered}>
            <Button
              content={t('common.buttons.reset')}
              disabled={isCreatingQuestion || (!isDirty && isEmpty(errors))}
              onClick={onResetBtnClick}
              className={globalStyles.secondaryBtn}
            />
            <Button
              type="submit"
              loading={isCreatingQuestion}
              content={t('common.buttons.create')}
              className={globalStyles.primaryBtn}
            />
          </div>
        </div>
      </FluidMenu>
    </Form>
  )
}

export default NewQuestionForm
