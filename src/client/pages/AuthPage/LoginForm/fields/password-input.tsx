import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'

import { Form } from 'client/semantic-imports'
import { PASSWORD_MAX_LENGTH } from 'atw-shared/utils'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  isLoading: boolean
}

const PasswordInput = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const [showPassword, setShowPassword] = useState<boolean>(false)

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const onShowPasswordIconClick = useCallback(() => {
    setShowPassword(!showPassword)
  }, [showPassword])

  const passwordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          id="login-form-username-input"
          {...register('password', {
            required: t('common.validation.required'),
          })}
          type={showPassword ? 'text' : 'password'}
          placeholder={errors.password?.message as string}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="current-password"
          spellCheck="false"
        />
        <i
          className={showPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showPassword, onShowPasswordIconClick, errors])

  return (
    <Form.Input
      control={passwordInput}
      label={t('authPage.login.fields.password')}
      disabled={isLoading}
      error={Boolean(errors.password?.message)}
    />
  )
}

export default PasswordInput
