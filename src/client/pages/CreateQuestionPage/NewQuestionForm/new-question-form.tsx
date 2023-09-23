import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { UseFormReturn } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { QUESTION_INPUT_MIN_LENGTH, QUESTION_INPUT_MAX_LENGTH } from 'atw-shared/utils'
import { Divider, Form, Button, Message } from 'client/semantic-imports'
import { CreateQuestionFormValues, DEFAULT_THEME } from 'client/utils'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'

import NumOfOptionsSlider from './config/num-of-options-slider'
import ExactSelectableOptionsCheckbox from './config/exact-selectable-options-checkbox'
import SelectableOptionsSlider from './config/selectable-options-slider'
import CanBeReansweredCheckbox from './config/can-be-reanswered-checkbox'

import CategoriesAutocomplete from './form/categories-autocomplete'
import OptionInputs from './form/option-inputs'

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
    // watch,
  } = form

  // const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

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
      <div className={styles.container}>
        <div className={styles.settings}>
          <div>
            <NumOfOptionsSlider form={form} />
          </div>
          <div>
            <ExactSelectableOptionsCheckbox form={form} />
          </div>
          <div>
            <SelectableOptionsSlider form={form} />
          </div>
          <div>
            <CanBeReansweredCheckbox form={form} />
          </div>
        </div>
        <Divider section hidden />
        <div className={styles.form}>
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
      </div>
    </Form>
  )
}

export default NewQuestionForm

// getAssetUrl(`survey-create-${currentTheme}.png`)
