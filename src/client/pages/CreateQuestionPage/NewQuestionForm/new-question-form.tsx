import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { MAX_NUM_OF_QUESTION_OPTIONS } from 'cat-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { AppButton, AppDivider, AppForm, AppGroup } from 'client/ui-building-blocks'
import { fixScrollPosition } from 'client/helpers'

import TypeSelect from './fields/type-select'
import TextInput from './fields/text-input'
import CategoryAutocomplete from './fields/category-autocomplete'
import NumOfOptionsSlider from './fields/num-of-options-slider'
import OptionInputs from './fields/option-inputs'
import CorrectOptionsAutocomplete from './fields/correct-options-autocomplete'

import type { View } from '../create-question-page'

type Props = {
  isCreatingQuestion: boolean
  activeView: View
  setActiveView: (view: View) => void
}

const NewQuestionForm = ({ isCreatingQuestion, activeView, setActiveView }: Props) => {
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

  const onNextClick = () => {
    handleSubmit(() => {
      setActiveView('FORM_2')
      fixScrollPosition(false)
    })()
  }

  const onPreviewClick = () => {
    handleSubmit(() => {
      setActiveView('PREVIEW')
      fixScrollPosition(false)
    })()
  }

  const onBackClick = () => {
    setActiveView('FORM_1')
    fixScrollPosition(false)
  }

  return (
    <>
      {activeView === 'FORM_1' && (
        <>
          <AppForm>
            <TextInput isLoading={isCreatingQuestion} />
            <TypeSelect />
            <CategoryAutocomplete isLoading={isCreatingQuestion} />
            <AppGroup size="small" fullWidth="mobile" alignment="verticalMobile">
              <AppButton
                variant="success"
                iconName="ARROW_RIGHT"
                iconPosition="right"
                text={t('common.buttons.next')}
                textPosition="right"
                position="center"
                onClick={onNextClick}
              />
              <AppButton
                variant="blank"
                type="reset"
                text={t('common.buttons.reset')}
                onClick={onResetBtnClick}
                disabled={isCreatingQuestion || !(isDirty || !isEmpty(errors))}
              />
            </AppGroup>
          </AppForm>
        </>
      )}
      {activeView === 'FORM_2' && (
        <AppForm>
          <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
          <AppDivider size="medium" />
          <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
          <CorrectOptionsAutocomplete isLoading={isCreatingQuestion} />
          <AppGroup size="small" fullWidth="mobile">
            <AppButton
              variant="success"
              type="reset"
              text={t('common.buttons.back')}
              textPosition="left"
              iconName="CHEVRON_LEFT"
              fullWidth
              onClick={onBackClick}
            />
            <AppButton
              variant="success"
              text={t('common.buttons.preview')}
              textPosition="right"
              onClick={onPreviewClick}
              iconName="CHEVRON_RIGHT"
              iconPosition="right"
              disabled={isCreatingQuestion}
            />
          </AppGroup>
        </AppForm>
      )}
    </>
  )
}

export default NewQuestionForm
