import { useCallback } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { USERNAME_MAX_LENGTH } from 'atw-shared/utils'
import { AuthenticationFormValues } from 'client/utils'

type Props = {
  form: UseFormReturn<AuthenticationFormValues>
  isLoading: boolean
}

const UsernameInput = ({ form, isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = form

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
        })}
        placeholder={errors.username?.message}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="off"
        spellCheck="false"
      />
    )
  }, [register, t, errors])

  return (
    <Form.Input
      control={usernameInput}
      label={t('authPage.login.fields.username')}
      disabled={isLoading}
      error={Boolean(errors.username?.message)}
    />
  )
}

export default UsernameInput
