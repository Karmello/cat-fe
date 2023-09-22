/* eslint-disable @typescript-eslint/no-extra-semi */
import { Controller, UseFormReturn } from 'react-hook-form'
import SemanticDatepicker from 'react-semantic-ui-datepickers'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { USER_MIN_DATE_OF_BIRTH } from 'atw-shared/utils'
import { DATE_PICKER_LOCALES, DEFAULT_THEME, RegisterFormValues } from 'client/utils'
import { getLocalLastUserConfig } from 'client/services'

type Props = {
  form: UseFormReturn<RegisterFormValues>
  isLoading: boolean
}

const DateOfBirthPicker = ({ form, isLoading }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    control,
    formState: { errors },
  } = form

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <Controller
      control={control}
      name="dateOfBirth"
      rules={{
        required: t('common.validation.required'),
      }}
      render={({ field: { name, value, onChange } }) => {
        return (
          <Form.Field
            control={() => (
              <SemanticDatepicker
                name={name}
                onChange={(e, data) => {
                  if (e) {
                    const date = data.value as Date
                    if (date) {
                      date.setHours(-new Date(date).getTimezoneOffset() / 60)
                      ;(e.target as HTMLInputElement).value = date.toString()
                    } else {
                      ;(e.target as HTMLInputElement).value = null
                    }
                    onChange(e)
                  }
                }}
                value={value ? new Date(value) : null}
                format={t('authPage.register.fields.dateOfBirth.format')}
                placeholder={t('authPage.register.fields.dateOfBirth.placeholder')}
                minDate={new Date(USER_MIN_DATE_OF_BIRTH)}
                maxDate={new Date()}
                autoComplete="off"
                locale={DATE_PICKER_LOCALES[i18n.language]}
                showToday={false}
                inverted={currentTheme === 'dark'}
                clearIcon={null}
              />
            )}
            label={t('authPage.register.fields.dateOfBirth.label')}
            disabled={isLoading}
            error={
              errors.dateOfBirth
                ? { content: errors.dateOfBirth.message, pointing: 'below' }
                : null
            }
          />
        )
      }}
    />
  )
}

export default DateOfBirthPicker
