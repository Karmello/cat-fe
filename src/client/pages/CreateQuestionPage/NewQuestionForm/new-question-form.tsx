import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'

import { MAX_NUM_OF_QUESTION_OPTIONS, QuestionType } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { Form } from 'client/semantic-imports'
import { AppButton, AppButtonGroup, AppDivider } from 'client/ui-building-blocks'

import TypeSelect from './fields/type-select'
import TextInput from './fields/text-input'
import CategoriesAutocomplete from './fields/categories-autocomplete'
import CanBeReansweredCheckbox from './fields/can-be-reanswered-checkbox'
import NumOfOptionsSlider from './fields/num-of-options-slider'
import NumOfSelectableOptionsSlider from './fields/num-of-selectable-options-slider'
import RangeOfSelectableOptionsSlider from './fields/range-of-selectable-options-slider'
import OptionInputs from './fields/option-inputs'

type Props = {
  onSubmit: () => void
  onTogglePreview: () => void
  isCreatingQuestion: boolean
}

const NewQuestionForm = ({ onSubmit, isCreatingQuestion, onTogglePreview }: Props) => {
  const { t } = useTranslation()

  const { handleSubmit, getValues } = useFormContext<CreateQuestionFormValues>()

  const { type, numOfOptions } = getValues()

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <TypeSelect />
      <AppDivider />
      <TextInput isLoading={isCreatingQuestion} />
      <AppDivider />
      <CategoriesAutocomplete isLoading={isCreatingQuestion} />
      <AppDivider size="large" />
      <CanBeReansweredCheckbox />
      <AppDivider size="large" />
      {type === QuestionType.SingleChoice && (
        <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
      )}
      {type === QuestionType.MultiChoiceExact && (
        <NumOfOptionsSlider step={1} min={3} max={MAX_NUM_OF_QUESTION_OPTIONS} />
      )}
      {type === QuestionType.MultiChoiceRange && (
        <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
      )}
      {type === QuestionType.Rating && (
        <>
          <NumOfOptionsSlider step={5} min={5} max={10} />
          <AppDivider size="large" />
        </>
      )}
      {type === QuestionType.MultiChoiceExact && (
        <>
          <AppDivider size="extra_large" />
          <NumOfSelectableOptionsSlider
            min={2}
            max={numOfOptions - 1}
            disabled={numOfOptions === 3}
          />
        </>
      )}
      {type === QuestionType.MultiChoiceRange && (
        <>
          <AppDivider size="extra_large" />
          <RangeOfSelectableOptionsSlider
            min={1}
            max={numOfOptions}
            disabled={numOfOptions === 2}
          />
        </>
      )}
      {type !== QuestionType.Rating && (
        <>
          <AppDivider size="extra_large" />
          <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
        </>
      )}
      <AppDivider size="large" />
      <AppButtonGroup centered>
        <AppButton
          type="submit"
          loading={isCreatingQuestion}
          text={t('common.buttons.create')}
          centered
        />
        <AppButton
          variant="tertiary"
          text={t('common.buttons.preview')}
          onClick={onTogglePreview}
          disabled={isCreatingQuestion}
        />
      </AppButtonGroup>
    </Form>
  )
}

export default NewQuestionForm
