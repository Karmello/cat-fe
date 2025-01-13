import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { MAX_NUM_OF_QUESTION_OPTIONS } from 'cat-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { AppButton, AppDivider, AppForm, AppGroup } from 'client/ui-building-blocks'
import { fixScrollPosition } from 'client/helpers'

import TypeSelect from './fields/type-select'
import TextInput from './fields/text-input'
import CategoriesAutocomplete from './fields/categories-autocomplete'
import NumOfOptionsSlider from './fields/num-of-options-slider'
import OptionInputs from './fields/option-inputs'

import NEW_QUESTION_EXAMPLES from '../new-question-examples'

import type { Screen } from '../create-question-page'

type Props = {
  isCreatingQuestion: boolean
  activeScreen: Screen
  setActiveScreen: (screen: Screen) => void
}

const NewQuestionForm = ({
  isCreatingQuestion,
  activeScreen,
  setActiveScreen,
}: Props) => {
  const { t } = useTranslation()

  const {
    handleSubmit,
    getValues,
    reset,
    formState: { isDirty, errors },
  } = useFormContext<CreateQuestionFormValues>()

  const onExampleClick = () => {
    reset(NEW_QUESTION_EXAMPLES[getValues().type], {
      keepDefaultValues: true,
    })
  }

  const onResetBtnClick = e => {
    e.preventDefault()
    reset()
  }

  const onNextClick = () => {
    handleSubmit(() => {
      setActiveScreen('FORM_2')
      fixScrollPosition(false)
    })()
  }

  const onPreviewClick = () => {
    handleSubmit(() => {
      setActiveScreen('PREVIEW')
      fixScrollPosition(false)
    })()
  }

  const onBackClick = () => {
    setActiveScreen('FORM_1')
    fixScrollPosition(false)
  }

  return (
    <>
      {activeScreen === 'FORM_1' && (
        <>
          <AppForm>
            <TypeSelect />
            <AppButton
              variant="outlined"
              text={t('createQuestionPage.exampleBtn')}
              size="small"
              position="center"
              onClick={onExampleClick}
              disabled={isCreatingQuestion}
            />
            <CategoriesAutocomplete isLoading={isCreatingQuestion} />
            <TextInput isLoading={isCreatingQuestion} />
            <AppGroup fullWidth>
              <AppButton
                variant="outlined"
                text={t('common.buttons.reset')}
                onClick={onResetBtnClick}
                disabled={isCreatingQuestion || !(isDirty || !isEmpty(errors))}
              />
              <AppButton
                variant="outlined"
                iconName="next"
                iconPosition="right"
                text={t('common.buttons.next')}
                textPosition="right"
                position="center"
                onClick={onNextClick}
              />
            </AppGroup>
          </AppForm>
        </>
      )}
      {activeScreen === 'FORM_2' && (
        <AppForm>
          <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
          <AppDivider size="medium" />
          <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
          <AppGroup fullWidth>
            <AppButton
              variant="outlined"
              text={t('common.buttons.back')}
              textPosition="left"
              iconName="prev"
              fullWidth
              onClick={onBackClick}
            />
            <AppButton
              variant="outlined"
              text={t('common.buttons.preview')}
              textPosition="right"
              onClick={onPreviewClick}
              iconName="next"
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
