/* eslint-disable @typescript-eslint/no-extra-semi */
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import { Form } from 'client/semantic-imports'
import { USER_MIN_DATE_OF_BIRTH } from 'atw-shared/utils'
import { getLocalLastUserConfig } from 'client/services'

import {
  DATE_PICKER_LOCALES,
  DEFAULT_THEME,
  UpdateUserDetailsFormValues,
} from 'client/utils'

type Props = {
  form: UseFormReturn<UpdateUserDetailsFormValues>
  isLoading: boolean
}

const DateOfBirthPicker = ({ form, isLoading }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    control,
    formState: { errors },
  } = form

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
                format={t('settingsPage.userDetails.fields.dateOfBirth.format')}
                placeholder={t('settingsPage.userDetails.fields.dateOfBirth.placeholder')}
                minDate={new Date(USER_MIN_DATE_OF_BIRTH)}
                maxDate={new Date()}
                autoComplete="off"
                locale={DATE_PICKER_LOCALES[i18n.language]}
                showToday={false}
                inverted={(getLocalLastUserConfig().theme || DEFAULT_THEME) === 'dark'}
                clearIcon={null}
              />
            )}
            label={t('settingsPage.userDetails.fields.dateOfBirth.label')}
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
