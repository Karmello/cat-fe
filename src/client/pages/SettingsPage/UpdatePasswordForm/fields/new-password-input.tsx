import { useFormContext, Controller } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from 'cat-shared/utils'
import { hasCredentialAllCharsValid } from 'cat-shared/validation'
import { AppFormInput } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
}

const NewPasswordInput = ({ isLoading }: Props) => {
  const { t } = useTranslation('cat')

  const {
    control,
    formState: { errors },
  } = useFormContext()

  return (
    <Controller
      control={control}
      name="newPassword"
      rules={{
        required: t('common.validation.required'),
        minLength: {
          value: PASSWORD_MIN_LENGTH,
          message: t('common.validation.minLength', { min: PASSWORD_MIN_LENGTH }),
        },
        maxLength: {
          value: PASSWORD_MAX_LENGTH,
          message: t('common.validation.maxLength', { max: PASSWORD_MAX_LENGTH }),
        },
        validate: value =>
          hasCredentialAllCharsValid(value, true) || t('common.validation.invalidChars'),
      }}
      render={({ field: { value, onChange } }) => {
        return (
          <AppFormInput
            value={value}
            onChange={onChange}
            label={t('common.password.newPassword')}
            info={t('authPage.register.password.info')}
            type="password"
            placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
            maxLength={PASSWORD_MAX_LENGTH}
            autoComplete="new-password"
            spellCheck={false}
            disabled={isLoading}
            error={String(errors?.newPassword?.message || '')}
          />
        )
      }}
    />
  )
}

export default NewPasswordInput
