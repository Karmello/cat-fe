import { useCallback, useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from 'atw-shared/utils'
import { UpdatePasswordFormValues } from 'client/utils'

import globalStyles from 'client/styles/globals.module.scss'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'

type Props = {
  form: UseFormReturn<UpdatePasswordFormValues>
  isLoading: boolean
}

const NewPasswordInput = ({ form, isLoading }: Props) => {
  const { t } = useTranslation()

  const [showPassword, setShowPassword] = useState<boolean>(false)

  const {
    register,
    formState: { errors },
  } = form

  const onShowPasswordIconClick = useCallback(() => {
    setShowPassword(!showPassword)
  }, [showPassword])

  const newPasswordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('newPassword', {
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
              hasCredentialAllCharsValid(value, true) ||
              t('common.validation.invalidChars'),
          })}
          type={!showPassword && 'password'}
          placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="new-password"
          spellCheck={false}
        />
        <i
          className={showPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showPassword, onShowPasswordIconClick])

  return (
    <Form.Input
      control={newPasswordInput}
      label={t('common.password.newPassword')}
      disabled={isLoading}
      error={
        errors.newPassword
          ? { content: errors.newPassword.message, pointing: 'below' }
          : null
      }
    />
  )
}

export default NewPasswordInput
