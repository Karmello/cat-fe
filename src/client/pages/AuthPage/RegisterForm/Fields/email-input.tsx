import { useCallback } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { isEmailValid } from 'atw-shared/validation'
import { EMAIL_MAX_LENGTH } from 'atw-shared/utils'
import { RegisterFormValues, ApiErrors } from 'client/utils'

type Props = {
  form: UseFormReturn<RegisterFormValues>
  isLoading: boolean
  apiErrors: ApiErrors
}

const EmailInput = ({ form, isLoading, apiErrors }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = form

  const emailInput = useCallback(() => {
    return (
      <input
        {...register('email', {
          required: t('common.validation.required'),
          validate: value => isEmailValid(value) || t('common.validation.invalid'),
        })}
        placeholder={t('common.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
        autoComplete="off"
        type="email"
      />
    )
  }, [register, t])

  const error =
    errors?.email?.message ||
    (apiErrors?.email ? t(`apiValidationErrors.${apiErrors.email}`) : '')

  return (
    <Form.Input
      control={emailInput}
      label={t('common.email.label')}
      disabled={isLoading}
      error={error ? { content: error, pointing: 'below' } : null}
    />
  )
}

export default EmailInput
