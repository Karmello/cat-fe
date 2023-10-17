import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { USER_MIN_DATE_OF_BIRTH } from 'atw-shared/utils'
import { Form } from 'client/semantic-imports'
import { AppDatePicker, AppDivider, AppParagraph } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
}

const DateOfBirthPicker = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    control,
    formState: { errors },
  } = useFormContext()

  return (
    <Controller
      control={control}
      name="dateOfBirth"
      rules={{
        required: t('common.validation.required'),
      }}
      render={({ field: { value, onChange } }) => {
        return (
          <Form.Field
            control={() => (
              <AppDatePicker
                value={value}
                minDate={new Date(USER_MIN_DATE_OF_BIRTH)}
                onChange={onChange}
              />
            )}
            label={
              <>
                <AppParagraph text={t('common.dateOfBirth.label')} size="small" />
                <AppDivider size="extra_small" />
              </>
            }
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
