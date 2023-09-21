import { useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { UseFormReturn } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import {
  MAX_NUM_OF_QUESTION_OPTIONS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
} from 'atw-shared/utils'

import { Divider, Form, Button, Message } from 'client/semantic-imports'
import { FluidMenu } from 'client/ui-building-blocks'
import { CreateQuestionFormValues, DEFAULT_THEME } from 'client/utils'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'

import TypeSelect from './CustomMenuItems/type-select'
import SelectableOptionsSelect from './CustomMenuItems/selectable-options-select'
import ExactNumOfOptionsCheckbox from './CustomMenuItems/exact-num-of-options-checkbox'
import ExactNumOfOptionsSelect from './CustomMenuItems/exact-num-of-options-select'
import MinNumOfOptionsSelect from './CustomMenuItems/min-num-of-options-select'
import MaxNumOfOptionsSelect from './CustomMenuItems/max-num-of-options-select'
import CanBeReansweredCheckbox from './CustomMenuItems/can-be-reanswered-checkbox'

import CategoriesAutocomplete from './Form/categories-autocomplete'
import OptionInputs from './Form/option-inputs'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  onSubmit: () => void
  isCreatingQuestion: boolean
}

const NewQuestionForm = ({ form, onSubmit, isCreatingQuestion }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    resetField,
    setValue,
    clearErrors,
    watch,
  } = form

  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')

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

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <FluidMenu
        imageSrc={getAssetUrl(`survey-create-${currentTheme}.png`)}
        imageHeight="100px"
        customMenuItems={[
          {
            node: <TypeSelect form={form} />,
          },
          {
            node: <SelectableOptionsSelect form={form} />,
          },
          {
            node: <ExactNumOfOptionsCheckbox form={form} />,
          },
          {
            node: <ExactNumOfOptionsSelect form={form} />,
            hide: !exactNumOfSelectableOptions,
          },
          {
            node: <MinNumOfOptionsSelect form={form} />,
            hide: exactNumOfSelectableOptions,
          },
          {
            node: <MaxNumOfOptionsSelect form={form} />,
            hide: exactNumOfSelectableOptions,
          },
          {
            node: <CanBeReansweredCheckbox form={form} />,
          },
        ]}
      >
        <div className={styles.formContainer}>
          <Message
            content={t('createQuestionPage.message')}
            className={globalStyles.message}
          />
          <Divider hidden section />
          <CategoriesAutocomplete form={form} isCreatingQuestion={isCreatingQuestion} />
          <Divider section />
          <Form.Input
            control={textInput}
            label={t('createQuestionPage.fields.yourQuestion')}
            disabled={isCreatingQuestion}
            error={
              errors.text ? { content: errors.text.message, pointing: 'below' } : null
            }
          />
          <Divider section />
          <OptionInputs form={form} isCreatingQuestion={isCreatingQuestion} />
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
