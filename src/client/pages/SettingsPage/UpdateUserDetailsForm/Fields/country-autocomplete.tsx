/* eslint-disable @typescript-eslint/no-extra-semi */
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { UpdateUserDetailsFormValues } from 'client/utils'
import { useGetCountries } from 'client/api'
import { displaySnackBar } from 'client/services'

type Props = {
  form: UseFormReturn<UpdateUserDetailsFormValues>
  isLoading: boolean
}

const CountryAutocomplete = ({ form, isLoading }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    control,
    formState: { errors },
    setError,
  } = form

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
            label={t('settingsPage.userDetails.fields.country.label')}
            placeholder={t('settingsPage.userDetails.fields.country.placeholder')}
            value={value}
            options={countries ? countries[i18n.language.toLowerCase()] : []}
            onChange={(e, data) => {
              if (e) {
                ;(e.target as HTMLInputElement).value = String(data.value)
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
