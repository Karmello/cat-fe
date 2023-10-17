import { useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { USERNAME_MAX_LENGTH, USERNAME_MIN_LENGTH } from 'atw-shared/utils'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'
import { ApiErrors } from 'client/utils'
import { AppDivider, AppFormInput, AppParagraph } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
  apiErrors: ApiErrors
}

const NewUsernameInput = ({ isLoading, apiErrors }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const usernameInput = useCallback(() => {
    return (
      <AppFormInput
        register={register('username', {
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
      label={
        <>
          <AppParagraph text={t('common.username.label')} size="small" />
          <AppDivider size="extra_small" />
        </>
      }
      disabled={isLoading}
      error={error ? { content: error, pointing: 'below' } : null}
    />
  )
}

export default NewUsernameInput
