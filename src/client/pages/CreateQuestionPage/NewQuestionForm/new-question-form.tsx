import { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'

import { Form, Button, Divider } from 'client/semantic-imports'

import TypeSelect from './fields/type-select'
import TextInput from './fields/text-input'
import CategoriesAutocomplete from './fields/categories-autocomplete'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './new-question-form.module.scss'
import RankingForm from './forms/ranking-form'
import RatingForm from './forms/rating-form'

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
    watch,
    setValue,
    resetField,
  } = useFormContext()

  const type = watch('type')

  useLayoutEffect(() => {
    resetField('text')
    resetField('categories')
  }, [type, resetField])

  const onResetBtnClick = e => {
    e.preventDefault()
    reset(null, { keepDefaultValues: false })
    setValue('type', type)
  }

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
        <Divider section />
        <RankingForm isCreatingQuestion={isCreatingQuestion} />
        <RatingForm />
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
