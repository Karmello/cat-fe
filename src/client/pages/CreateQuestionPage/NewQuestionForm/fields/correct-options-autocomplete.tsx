import { useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { AppFormAutoComplete } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
}

const CorrectOptionsAutocomplete = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    control,
    formState: { errors },
    getValues,
    setValue,
  } = useFormContext()

  const { numOfOptions } = getValues()

  const OPTIONS = useMemo(() => {
    setValue('correctOptions', [])
    return Array.from({ length: numOfOptions }, (v: unknown, k: number) => ({
      value: String(k),
      text: t('createQuestionPage.fields.answerNumber', { n: k + 1 }),
    }))
  }, [numOfOptions, setValue, t])

  return (
    <Controller
      control={control}
      name="correctOptions"
      rules={{
        required: t('common.validation.required'),
      }}
      render={({ field: { value, onChange } }) => {
        return (
          <AppFormAutoComplete
            value={value}
            options={OPTIONS || []}
            label={t('createQuestionPage.fields.correctOptions.label')}
            placeholder={t('createQuestionPage.fields.correctOptions.placeholder')}
            disabled={isLoading}
            onChange={onChange}
            required
            multiple
            error={String(errors.correctOptions?.message || '')}
          />
        )
      }}
    />
  )
}

export default CorrectOptionsAutocomplete
