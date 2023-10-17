import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'

import { AppFormInput } from 'client/ui-building-blocks'
import { PASSWORD_MAX_LENGTH } from 'atw-shared/utils'

type Props = {
  isLoading: boolean
}

const PasswordInput = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  return (
    <AppFormInput
      id="login-form-username-input"
      register={register('password', {
        required: t('common.validation.required'),
      })}
      label={t('common.password.password')}
      type="password"
      placeholder={errors.password?.message as string}
      maxLength={PASSWORD_MAX_LENGTH}
      autoComplete="current-password"
      spellCheck={false}
      disabled={isLoading}
      error={String(errors.password?.message || '')}
    />
  )
}

export default PasswordInput
