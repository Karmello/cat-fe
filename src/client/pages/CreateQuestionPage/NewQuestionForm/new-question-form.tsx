import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { MAX_NUM_OF_QUESTION_OPTIONS, QuestionType } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { AppButton, AppDivider, AppForm, AppGroup } from 'client/ui-building-blocks'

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

  const {
    handleSubmit,
    getValues,
    reset,
    formState: { isDirty, errors },
  } = useFormContext<CreateQuestionFormValues>()

  const { type, numOfOptions } = getValues()

  const onResetBtnClick = e => {
    e.preventDefault()
    reset()
  }

  return (
    <AppForm
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <TypeSelect />
      <TextInput isLoading={isCreatingQuestion} />
      <CategoriesAutocomplete isLoading={isCreatingQuestion} />
      <div>
        <AppDivider size="small" />
        <CanBeReansweredCheckbox />
        <AppDivider size="small" />
      </div>
      {type === QuestionType.SingleChoice && (
        <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
      )}
      {type === QuestionType.MultiChoiceExact && (
        <NumOfOptionsSlider step={1} min={3} max={MAX_NUM_OF_QUESTION_OPTIONS} />
      )}
      {type === QuestionType.MultiChoiceRange && (
        <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
      )}
      {type === QuestionType.Rating && <NumOfOptionsSlider step={5} min={5} max={10} />}
      {type === QuestionType.MultiChoiceExact && (
        <NumOfSelectableOptionsSlider
          min={2}
          max={numOfOptions - 1}
          disabled={numOfOptions === 3}
        />
      )}
      {type === QuestionType.MultiChoiceRange && (
        <RangeOfSelectableOptionsSlider
          min={1}
          max={numOfOptions}
          disabled={numOfOptions === 2}
        />
      )}
      {type !== QuestionType.Rating && (
        <>
          <AppDivider size="medium" />
          <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
        </>
      )}
      <AppGroup fullWidth alignment="verticalMobile">
        <AppButton
          variant="outlined"
          text={t('common.buttons.preview')}
          onClick={onTogglePreview}
          disabled={isCreatingQuestion}
        />
        <AppButton
          variant="outlined"
          text={t('common.buttons.reset')}
          onClick={onResetBtnClick}
          disabled={isCreatingQuestion || !(isDirty || !isEmpty(errors))}
        />
        <AppButton
          type="submit"
          loading={isCreatingQuestion}
          text={t('common.buttons.create')}
        />
      </AppGroup>
    </AppForm>
  )
}

export default NewQuestionForm
