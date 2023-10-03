import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'

import { Form } from 'client/semantic-imports'
import { USERNAME_MAX_LENGTH } from 'atw-shared/utils'

type Props = {
  isLoading: boolean
}

const UsernameInput = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
        })}
        placeholder={errors.username?.message as string}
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
