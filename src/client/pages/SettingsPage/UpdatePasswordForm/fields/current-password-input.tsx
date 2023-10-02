import { useCallback, useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { PASSWORD_MAX_LENGTH } from 'atw-shared/utils'
import { UpdatePasswordFormValues } from 'client/utils'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<UpdatePasswordFormValues>
  isLoading: boolean
}

const CurrentPasswordInput = ({ form, isLoading }: Props) => {
  const { t } = useTranslation()

  const [showPassword, setShowPassword] = useState<boolean>(false)

  const {
    register,
    formState: { errors },
  } = form

  const onShowPasswordIconClick = useCallback(() => {
    setShowPassword(!showPassword)
  }, [showPassword])

  const currentPasswordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('currentPassword', {
            required: t('common.validation.required'),
          })}
          type={!showPassword && 'password'}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="current-password"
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
      control={currentPasswordInput}
      label={t('settingsPage.password.fields.currentPassword')}
      disabled={isLoading}
      error={
        errors.currentPassword
          ? { content: errors.currentPassword.message, pointing: 'below' }
          : null
      }
    />
  )
}

export default CurrentPasswordInput
