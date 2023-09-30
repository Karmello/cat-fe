import { useEffect } from 'react'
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
    watch,
    formState: { errors, isDirty },
    reset,
    setValue,
    getValues,
  } = useFormContext<CreateQuestionFormValues>()

  const onResetBtnClick = e => {
    e.preventDefault()
    reset()
  }

  useEffect(() => {
    const subscription = watch(
      (
        { type, numOfOptions, numOfSelectableOptions, rangeOfSelectableOptions },
        { name }
      ) => {
        if (
          ['numOfOptions', 'multiChoice', 'exactNumOfSelectableOptions'].includes(name)
        ) {
          if (type === QuestionType.MultiChoiceExact) {
            if (numOfOptions <= 2) {
              // setValue('exactNumOfSelectableOptions', false)
            } else if (numOfOptions === 3) {
              setValue('numOfSelectableOptions', 2)
            }
            if (numOfSelectableOptions < 2) {
              setValue('numOfSelectableOptions', 2)
            } else if (numOfSelectableOptions >= numOfOptions) {
              setValue('numOfSelectableOptions', numOfOptions - 1)
            }
          } else if (type === QuestionType.MultiChoiceRange) {
            if (rangeOfSelectableOptions[1] > numOfOptions) {
              setValue('rangeOfSelectableOptions', [
                rangeOfSelectableOptions[0] >= numOfOptions
                  ? numOfOptions - 1
                  : rangeOfSelectableOptions[0],
                numOfOptions,
              ])
            }
          }
        }
      }
    )
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { type } = getValues()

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
        <TextInput isLoading={isCreatingQuestion} />
        <Divider hidden />
        <Divider hidden />
        <CategoriesAutocomplete isLoading={isCreatingQuestion} />
        <Divider hidden />
        <Divider hidden />
        <CanBeReansweredCheckbox />
        <Divider section />
        <Divider hidden />
        {type === QuestionType.Rating ? (
          <NumOfOptionsSlider step={5} min={5} max={10} />
        ) : (
          <NumOfOptionsSlider step={1} min={2} max={MAX_NUM_OF_QUESTION_OPTIONS} />
        )}
        {type === QuestionType.MultiChoiceExact && (
          <>
            <Divider hidden />
            <NumOfSelectableOptionsSlider />
          </>
        )}
        {type === QuestionType.MultiChoiceRange && (
          <>
            <Divider hidden />
            <RangeOfSelectableOptionsSlider />
          </>
        )}
        <Divider section />
        <Divider section hidden />
        <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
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
