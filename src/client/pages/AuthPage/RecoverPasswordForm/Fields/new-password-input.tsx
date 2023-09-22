import { useCallback, useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from 'atw-shared/utils'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'
import { RecoverPasswordFormValues } from 'client/utils'
import { useAppContext } from 'client/hooks'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<RecoverPasswordFormValues>
  isLoading: boolean
  getRecoveryLinkSuccess: boolean
}

const NewPasswordInput = ({ form, isLoading, getRecoveryLinkSuccess }: Props) => {
  const { t } = useTranslation()

  const [showNewPassword, setShowNewPassword] = useState<boolean>(false)

  const { recoverPassToken } = useAppContext()

  const {
    register,
    formState: { errors },
  } = form

  const onShowNewPasswordIconClick = useCallback(() => {
    setShowNewPassword(!showNewPassword)
  }, [showNewPassword])

  const isDisabled = isLoading || !recoverPassToken || !getRecoveryLinkSuccess

  const newPasswordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('newPassword', {
            disabled: isDisabled,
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
          type={!showNewPassword && 'password'}
          placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="off"
        />
        <i
          className={showNewPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowNewPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showNewPassword, onShowNewPasswordIconClick, isDisabled])

  return (
    <Form.Input
      control={newPasswordInput}
      label={t('common.password.newPassword')}
      disabled={isDisabled}
      error={
        errors.newPassword
          ? { content: errors.newPassword.message, pointing: 'below' }
          : null
      }
    />
  )
}

export default NewPasswordInput
