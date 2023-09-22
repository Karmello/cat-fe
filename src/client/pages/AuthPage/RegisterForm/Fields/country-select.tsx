/* eslint-disable @typescript-eslint/no-extra-semi */
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { useGetCountries } from 'client/api'
import { RegisterFormValues } from 'client/utils'

type Props = {
  form: UseFormReturn<RegisterFormValues>
  isLoading: boolean
  regisApiErrors: RegisterFormValues
  setRegisApiErrors: (errors: RegisterFormValues) => void
}

const CountrySelect = ({ form, isLoading, regisApiErrors, setRegisApiErrors }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    control,
    formState: { errors },
  } = form

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      if (err?.msg) {
        setRegisApiErrors({
          ...regisApiErrors,
          country: t(`apiMsgs.${err.msg.code}`),
        })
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
            label={t('authPage.register.fields.country.label')}
            placeholder={t('authPage.register.fields.country.placeholder')}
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

export default CountrySelect
