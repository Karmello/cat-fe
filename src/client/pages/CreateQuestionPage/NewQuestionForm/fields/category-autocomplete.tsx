import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { AppFormAutoComplete } from 'client/ui-building-blocks'
import { useGetQuestionCategories } from 'client/api'

type Props = {
  isLoading: boolean
}

const CategoryAutocomplete = ({ isLoading }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    control,
    formState: { errors },
    setError,
  } = useFormContext()

  const { isFetching: isFetchingCategories, data: categories } = useGetQuestionCategories(
    {
      onError: err => {
        if (err?.msg) {
          setError('categories', {
            message: err.msg.text,
          })
        }
      },
    }
  )

  return (
    <Controller
      control={control}
      name="category"
      rules={{
        required: t('common.validation.required'),
      }}
      render={({ field: { value, onChange } }) => {
        return (
          <AppFormAutoComplete
            value={value}
            options={categories ? categories[i18n.language.toLowerCase()] : []}
            label={t('createQuestionPage.fields.category.label')}
            placeholder={t('createQuestionPage.fields.category.placeholder')}
            disabled={isLoading || isFetchingCategories}
            onChange={onChange}
            required
            error={String(errors.category?.message || '')}
          />
        )
      }}
    />
  )
}

export default CategoryAutocomplete
