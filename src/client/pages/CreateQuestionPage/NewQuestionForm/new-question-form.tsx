import { useTranslation } from 'react-i18next'
import { UseFormReturn } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { Divider, Form, Button } from 'client/semantic-imports'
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
  } = form

  const onResetBtnClick = e => {
    e.preventDefault()
    window.scrollTo(0, 0)
    reset()
  }

  const numOfOptions = watch('numOfOptions')
  const multiChoice = watch('multiChoice')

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
        <MultiChoiceRadio form={form} />
        <Divider section />
        <NumOfOptionsSlider form={form} min={MIN_NUM_OF_QUESTION_OPTIONS} />
        <Divider hidden />
        <Divider section />
        {multiChoice ? (
          <>
            <RangeOfSelectableOptionsSlider
              form={form}
              min={MIN_NUM_OF_QUESTION_OPTIONS}
            />
            <Divider hidden />
            <Divider section />
          </>
        ) : (
          <>
            {numOfOptions > 2 ? (
              <>
                <NumOfSelectableOptionsSlider form={form} />
                <Divider hidden />
                <Divider section />
              </>
            ) : null}
          </>
        )}
        <CanBeReansweredCheckbox form={form} />
        <Divider section />
        <Divider hidden />
        <OptionInputs form={form} isLoading={isCreatingQuestion} />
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
    </Form>
  )
}

export default NewQuestionForm
