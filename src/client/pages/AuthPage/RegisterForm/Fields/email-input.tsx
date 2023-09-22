import { useCallback } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { isEmailValid } from 'atw-shared/validation'
import { EMAIL_MAX_LENGTH } from 'atw-shared/utils'
import { RegisterFormValues } from 'client/utils'

type Props = {
  form: UseFormReturn<RegisterFormValues>
  isLoading: boolean
}

const EmailInput = ({ form, isLoading }: Props) => {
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

  return (
    <Form.Input
      control={emailInput}
      label={t('common.email.label')}
      disabled={isLoading}
      error={errors.email ? { content: errors.email.message, pointing: 'below' } : null}
    />
  )
}

export default EmailInput
