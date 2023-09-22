import { useCallback } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { RecoverPasswordFormValues } from 'client/utils'
import { EMAIL_MAX_LENGTH } from 'atw-shared/utils'
import { isEmailValid } from 'atw-shared/validation'

type Props = {
  form: UseFormReturn<RecoverPasswordFormValues>
  getRecoveryLinkSuccess: boolean
}

const EmailInput = ({ form, getRecoveryLinkSuccess }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = form

  const emailInput = useCallback(() => {
    return (
      <input
        {...register('email', {
          disabled: getRecoveryLinkSuccess,
          required: t('common.validation.required'),
          validate: value => isEmailValid(value) || t('common.validation.invalid'),
        })}
        placeholder={t('common.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
        type="email"
        autoComplete="off"
        spellCheck="false"
      />
    )
  }, [register, t, getRecoveryLinkSuccess])

  return (
    <Form.Input
      control={emailInput}
      label={t('common.email.label')}
      // disabled={isLoading || getRecoveryLinkSuccess}
      error={errors.email ? { content: errors.email.message, pointing: 'below' } : null}
    />
  )
}

export default EmailInput
