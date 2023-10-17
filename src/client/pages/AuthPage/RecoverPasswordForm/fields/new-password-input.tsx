import { useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { AppDivider, AppFormInput, AppParagraph } from 'client/ui-building-blocks'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from 'atw-shared/utils'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'
import { useAppContext } from 'client/hooks'

type Props = {
  isLoading: boolean
  getRecoveryLinkSuccess: boolean
}

const NewPasswordInput = ({ isLoading, getRecoveryLinkSuccess }: Props) => {
  const { t } = useTranslation()

  const { recoverPassToken } = useAppContext()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const isDisabled = isLoading || !recoverPassToken || !getRecoveryLinkSuccess

  const newPasswordInput = useCallback(() => {
    return (
      <AppFormInput
        register={register('newPassword', {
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
        type="password"
        placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
        maxLength={PASSWORD_MAX_LENGTH}
        autoComplete="off"
      />
    )
  }, [register, t, isDisabled])

  return (
    <Form.Input
      control={newPasswordInput}
      label={
        <>
          <AppParagraph text={t('common.password.newPassword')} size="small" />
          <AppDivider size="extra_small" />
        </>
      }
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
