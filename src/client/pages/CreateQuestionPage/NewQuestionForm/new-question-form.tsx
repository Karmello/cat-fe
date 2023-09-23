import { useTranslation } from 'react-i18next'
import { UseFormReturn } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { Divider, Form, Button, Message } from 'client/semantic-imports'
import { CreateQuestionFormValues, DEFAULT_THEME } from 'client/utils'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'

import NumOfOptionsSlider from './config/num-of-options-slider'
import ExactSelectableOptionsCheckbox from './config/exact-selectable-options-checkbox'
import SelectableOptionsSlider from './config/selectable-options-slider'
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

const NewQuestionForm = ({ form, onSubmit, isCreatingQuestion }: Props) => {
  const { t } = useTranslation()

  const {
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = form

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  const onResetBtnClick = e => {
    e.preventDefault()
    window.scrollTo(0, 0)
    reset()
  }

  return (
    <>
      <div>
        <img
          src={getAssetUrl(`survey-create-${currentTheme}.png`)}
          alt="Create new poll"
          width="87px"
          height="95px"
        />
      </div>
      <Form
        onSubmit={handleSubmit(() => {
          return onSubmit()
        })}
      >
        <div className={styles.container}>
          <div className={styles.settings}>
            <div>
              <NumOfOptionsSlider form={form} />
            </div>
            <div>
              <ExactSelectableOptionsCheckbox form={form} />
            </div>
            <div>
              <SelectableOptionsSlider form={form} />
            </div>
            <div>
              <CanBeReansweredCheckbox form={form} />
            </div>
          </div>
          <Divider section hidden />
          <div className={styles.form}>
            <Message
              content={t('createQuestionPage.message')}
              className={globalStyles.message}
            />
            <Divider hidden section />
            <CategoriesAutocomplete form={form} isLoading={isCreatingQuestion} />
            <Divider section />
            <TextInput form={form} isLoading={isCreatingQuestion} />
            <Divider section />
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
        </div>
      </Form>
    </>
  )
}

export default NewQuestionForm
