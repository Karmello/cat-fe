import { useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { ApiErrors } from 'client/utils'
import { EMAIL_MAX_LENGTH } from 'atw-shared/utils'
import { isEmailValid } from 'atw-shared/validation'
import { AppDivider, AppFormInput, AppParagraph } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
  apiErrors: ApiErrors
}

const NewEmailInput = ({ isLoading, apiErrors }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const emailInput = useCallback(() => {
    return (
      <AppFormInput
        register={register('email', {
          required: t('common.validation.required'),
          validate: value => isEmailValid(value) || t('common.validation.invalid'),
        })}
        placeholder={t('common.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
        autoComplete="off"
        spellCheck={false}
      />
    )
  }, [register, t])

  const error =
    errors?.email?.message ||
    (apiErrors?.email ? t(`apiValidationErrors.${apiErrors.email}`) : '')

  return (
    <Form.Input
      control={emailInput}
      label={
        <>
          <AppParagraph text={t('common.email.label')} size="small" />
          <AppDivider size="extra_small" />
        </>
      }
      disabled={isLoading}
      error={error ? { content: error, pointing: 'below' } : null}
    />
  )
}

export default NewEmailInput
