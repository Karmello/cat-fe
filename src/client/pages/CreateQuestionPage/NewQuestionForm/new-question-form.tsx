import { useTranslation } from 'react-i18next'
import { UseFormReturn } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { Divider, Form, Button } from 'client/semantic-imports'
import { CreateQuestionFormValues } from 'client/utils'

import NumOfOptionsSlider from './config/num-of-options-slider'
import NumOfSelectableOptionsSlider from './config/num-of-selectable-options-slider'
import CanBeReansweredCheckbox from './config/can-be-reanswered-checkbox'

import CategoriesAutocomplete from './form/categories-autocomplete'
import TextInput from './form/text-input'
import OptionInputs from './form/option-inputs'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  onSubmit: () => void
  isCreatingQuestion: boolean
}

const MIN_NUM_OF_QUESTION_OPTIONS = 1

const NewQuestionForm = ({ form, onSubmit, isCreatingQuestion }: Props) => {
  const { t } = useTranslation()

  const {
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = form

  const onResetBtnClick = e => {
    e.preventDefault()
    window.scrollTo(0, 0)
    reset()
  }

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
        <NumOfSelectableOptionsSlider form={form} min={MIN_NUM_OF_QUESTION_OPTIONS} />
        <Divider hidden />
        <CanBeReansweredCheckbox form={form} />
        <Divider hidden section />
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
