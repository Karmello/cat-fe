import { useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { AppDivider, AppFormInput, AppParagraph } from 'client/ui-building-blocks'
import { Form } from 'client/semantic-imports'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from 'atw-shared/utils'

type Props = {
  isLoading: boolean
}

const PasswordInput = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const passwordInput = useCallback(() => {
    return (
      <AppFormInput
        register={register('password', {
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
        type="password"
        placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
        maxLength={PASSWORD_MAX_LENGTH}
        autoComplete="new-password"
        spellCheck={false}
      />
    )
  }, [register, t])

  return (
    <Form.Input
      control={passwordInput}
      label={
        <>
          <AppParagraph text={t('common.password.password')} size="small" />
          <AppDivider size="extra_small" />
        </>
      }
      disabled={isLoading}
      error={
        errors.password ? { content: errors.password.message, pointing: 'below' } : null
      }
    />
  )
}

export default PasswordInput
