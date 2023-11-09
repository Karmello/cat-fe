import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { AppButton, AppDivider, AppForm, AppGroup } from 'client/ui-building-blocks'

import TextInput from './fields/text-input'
import CategoriesAutocomplete from './fields/categories-autocomplete'
import NumOfOptionsSlider from './fields/num-of-options-slider'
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
    reset,
    formState: { isDirty, errors },
  } = useFormContext<CreateQuestionFormValues>()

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
      <TextInput isLoading={isCreatingQuestion} />
      <CategoriesAutocomplete isLoading={isCreatingQuestion} />
      <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
      <AppDivider size="medium" />
      <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
      <AppGroup fullWidth>
        <AppButton
          type="submit"
          loading={isCreatingQuestion}
          text={t('common.buttons.create')}
        />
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
      </AppGroup>
    </AppForm>
  )
}

export default NewQuestionForm
