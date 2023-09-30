import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { MAX_NUM_OF_QUESTION_OPTIONS, QuestionType } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { Form, Button, Divider } from 'client/semantic-imports'

import TypeSelect from './fields/type-select'
import TextInput from './fields/text-input'
import CategoriesAutocomplete from './fields/categories-autocomplete'
import CanBeReansweredCheckbox from './fields/can-be-reanswered-checkbox'
import NumOfOptionsSlider from './fields/num-of-options-slider'
import NumOfSelectableOptionsSlider from './fields/num-of-selectable-options-slider'
import RangeOfSelectableOptionsSlider from './fields/range-of-selectable-options-slider'
import OptionInputs from './fields/option-inputs'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './new-question-form.module.scss'

type Props = {
  onSubmit: () => void
  isCreatingQuestion: boolean
}

const NewQuestionForm = ({ onSubmit, isCreatingQuestion }: Props) => {
  const { t } = useTranslation()

  const {
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    getValues,
  } = useFormContext<CreateQuestionFormValues>()

  const onResetBtnClick = e => {
    e.preventDefault()
    reset()
  }

  const { type, numOfOptions } = getValues()

  return (
    <Form
      onSubmit={handleSubmit(() => {
        return onSubmit()
      })}
    >
      <div className={styles.container}>
        <TypeSelect />
        <Divider hidden />
        <Divider hidden />
        <CategoriesAutocomplete isLoading={isCreatingQuestion} />
        <Divider hidden />
        <Divider hidden />
        <TextInput isLoading={isCreatingQuestion} />
        <Divider hidden />
        <Divider hidden />
        <CanBeReansweredCheckbox />
        <Divider section />
        <Divider hidden />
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
          <>
            <Divider hidden section />
            <NumOfSelectableOptionsSlider
              min={2}
              max={numOfOptions - 1}
              disabled={numOfOptions === 3}
            />
          </>
        )}
        {type === QuestionType.MultiChoiceRange && (
          <>
            <Divider hidden section />
            <RangeOfSelectableOptionsSlider
              min={1}
              max={numOfOptions}
              disabled={numOfOptions === 2}
            />
          </>
        )}
        {type !== QuestionType.Rating && (
          <>
            <Divider section />
            <Divider section hidden />
            <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
          </>
        )}
        <Divider hidden section />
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
