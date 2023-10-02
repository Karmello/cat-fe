import { useCallback } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { USERNAME_MAX_LENGTH, USERNAME_MIN_LENGTH } from 'atw-shared/utils'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'
import { ApiErrors, UpdateUserDetailsFormValues } from 'client/utils'

type Props = {
  form: UseFormReturn<UpdateUserDetailsFormValues>
  isLoading: boolean
  apiErrors: ApiErrors
}

const UsernameInput = ({ form, isLoading, apiErrors }: Props) => {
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
          minLength: {
            value: USERNAME_MIN_LENGTH,
            message: t('common.validation.minLength', { min: USERNAME_MIN_LENGTH }),
          },
          maxLength: {
            value: USERNAME_MAX_LENGTH,
            message: t('common.validation.maxLength', { max: USERNAME_MAX_LENGTH }),
          },
          validate: value =>
            hasCredentialAllCharsValid(value) || t('common.validation.invalidChars'),
        })}
        placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="off"
        spellCheck={false}
      />
    )
  }, [register, t])

  const error =
    errors?.username?.message ||
    (apiErrors?.username ? t(`apiValidationErrors.${apiErrors.username}`) : '')

  return (
    <Form.Input
      control={usernameInput}
      label={t('settingsPage.userDetails.fields.username')}
      disabled={isLoading}
      error={error ? { content: error, pointing: 'below' } : null}
    />
  )
}

export default UsernameInput
