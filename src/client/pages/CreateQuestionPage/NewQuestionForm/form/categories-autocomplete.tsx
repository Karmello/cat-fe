import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form, Dropdown } from 'client/semantic-imports'
import { CreateQuestionFormValues } from 'client/utils'
import { useGetQuestionCategories } from 'client/api'
import { QUESTION_MAX_NUM_OF_CATEGORIES } from 'atw-shared/utils'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  isCreatingQuestion: boolean
}

const CategoriesAutocomplete = ({ form, isCreatingQuestion }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    control,
    formState: { errors },
  } = form

  const { isFetching: isFetchingCategories, data: categories } = useGetQuestionCategories(
    {
      onError: err => {
        if (err?.msg) {
          form.setError('categories', {
            message: err.msg.text,
          })
        }
      },
    }
  )

  return (
    <Controller
      control={control}
      name="categories"
      rules={{
        required: t('common.validation.required'),
      }}
      render={({ field: { value, onChange } }) => {
        return (
          <Form.Dropdown
            label={t('createQuestionPage.fields.categories.label')}
            disabled={isFetchingCategories}
            control={() => (
              <Dropdown
                options={categories ? categories[i18n.language.toLowerCase()] : []}
                value={value}
                onChange={(e, data) => {
                  if ((data.value as string[]).length > QUESTION_MAX_NUM_OF_CATEGORIES)
                    return
                  onChange({ target: { value: data.value } })
                }}
                loading={isFetchingCategories}
                placeholder={t('createQuestionPage.fields.categories.placeholder')}
                noResultsMessage={t(
                  'createQuestionPage.fields.categories.noResultsMessage'
                )}
                search
                selection
                fluid
                multiple
                disabled={isCreatingQuestion}
              />
            )}
            error={
              errors.categories
                ? {
                    content: errors.categories.message,
                    pointing: 'below',
                  }
                : null
            }
          />
        )
      }}
    />
  )
}

export default CategoriesAutocomplete
