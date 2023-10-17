import { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Controller, useFormContext } from 'react-hook-form'
import { DropdownProps } from 'semantic-ui-react'

import { Form } from 'client/semantic-imports'
import { useGetCountries } from 'client/api'
import { displaySnackBar } from 'client/services'
import { AppParagraph, AppDivider } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
}

const CountryAutocomplete = ({ isLoading }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    control,
    formState: { errors },
    setError,
  } = useFormContext()

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      if (err?.msg) {
        setError('country', {
          message: t(`apiMsgs.${err.msg.code}`),
        })
        displaySnackBar(err.msg)
      }
    },
  })

  return (
    <Controller
      control={control}
      name="country"
      rules={{
        required: t('common.validation.required'),
      }}
      render={({ field: { value, onChange } }) => {
        return (
          <Form.Dropdown
            label={
              <>
                <AppParagraph text={t('common.country.label')} size="small" />
                <AppDivider size="extra_small" />
              </>
            }
            placeholder={t('common.country.placeholder')}
            value={value}
            options={countries ? countries[i18n.language.toLowerCase()] : []}
            onChange={(e: ChangeEvent<HTMLInputElement>, data: DropdownProps) => {
              if (e) {
                e.target.value = String(data.value)
                onChange(e)
              }
            }}
            search
            selection
            loading={isLoadingCountries}
            disabled={isLoading}
            error={
              errors.country
                ? { content: errors.country.message, pointing: 'below' }
                : null
            }
          />
        )
      }}
    />
  )
}

export default CountryAutocomplete
