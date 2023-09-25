import { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { UseFormReturn } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { Form, Button, Divider } from 'client/semantic-imports'
import { CreateQuestionFormValues } from 'client/utils'

import TextInput from './fields/text-input'
import CategoriesAutocomplete from './fields/categories-autocomplete'
import NumOfOptionsSlider from './fields/num-of-options-slider'
import MultiChoiceRadio from './fields/multi-choice-radio'
import NumOfSelectableOptionsSlider from './fields/num-of-selectable-options-slider'
import RangeOfSelectableOptionsSlider from './fields/range-of-selectable-options-slider'
import CanBeReansweredCheckbox from './fields/can-be-reanswered-checkbox'
import OptionInputs from './fields/option-inputs'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  onSubmit: () => void
  isCreatingQuestion: boolean
}

const MIN_NUM_OF_QUESTION_OPTIONS = 2

const NewQuestionForm = ({ form, onSubmit, isCreatingQuestion }: Props) => {
  const { t } = useTranslation()

  const {
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
    setValue,
  } = form

  const onResetBtnClick = e => {
    e.preventDefault()
    reset()
  }

  const numOfOptions = watch('numOfOptions')
  const multiChoice = watch('multiChoice')
  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const numOfSelectableOptions = watch('numOfSelectableOptions')
  const rangeOfSelectableOptions = watch('rangeOfSelectableOptions')

  useLayoutEffect(() => {
    if (multiChoice) {
      if (exactNumOfSelectableOptions) {
        if (numOfOptions === 3) {
          setValue('numOfSelectableOptions', 2)
        } else if (numOfOptions <= 2) {
          setValue('exactNumOfSelectableOptions', false)
        } else if (numOfOptions <= numOfSelectableOptions) {
          setValue('numOfSelectableOptions', numOfOptions - 1)
        } else if (numOfSelectableOptions < 2) {
          setValue('numOfSelectableOptions', 2)
        }
      } else {
        if (rangeOfSelectableOptions[1] > numOfOptions) {
          setValue('rangeOfSelectableOptions', [
            rangeOfSelectableOptions[0] === numOfOptions
              ? numOfOptions - 1
              : rangeOfSelectableOptions[0],
            numOfOptions,
          ])
        }
      }
    } else {
      setValue('exactNumOfSelectableOptions', true)
      setValue('numOfSelectableOptions', 1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numOfOptions, multiChoice, exactNumOfSelectableOptions])

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <div className={styles.container}>
        <TextInput form={form} isLoading={isCreatingQuestion} />
        <Divider hidden />
        <Divider hidden />
        <CategoriesAutocomplete form={form} isLoading={isCreatingQuestion} />
        <Divider hidden />
        <Divider hidden />
        <NumOfOptionsSlider form={form} min={MIN_NUM_OF_QUESTION_OPTIONS} />
        <Divider hidden />
        <Divider section />
        <MultiChoiceRadio form={form} />
        {multiChoice ? (
          <>
            <Divider hidden />
            {exactNumOfSelectableOptions ? (
              <NumOfSelectableOptionsSlider form={form} />
            ) : (
              <RangeOfSelectableOptionsSlider form={form} />
            )}
            <Divider hidden />
          </>
        ) : null}
        <Divider section />
        <CanBeReansweredCheckbox form={form} />
        <Divider section />
        <Divider hidden />
        <OptionInputs form={form} isLoading={isCreatingQuestion} />
        <Divider hidden />
        <Divider hidden />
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
    </Form>
  )
}

export default NewQuestionForm
