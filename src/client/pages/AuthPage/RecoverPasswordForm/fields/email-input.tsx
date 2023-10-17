import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { AppFormInput } from 'client/ui-building-blocks'
import { ApiErrors } from 'client/utils'
import { EMAIL_MAX_LENGTH } from 'atw-shared/utils'
import { isEmailValid } from 'atw-shared/validation'

type Props = {
  getRecoveryLinkSuccess: boolean
  apiErrors: ApiErrors
  isLoading: boolean
}

const EmailInput = ({ getRecoveryLinkSuccess, apiErrors, isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const error =
    errors?.email?.message ||
    (apiErrors?.email ? t(`apiValidationErrors.${apiErrors.email}`) : '')

  const isDisabled = isLoading || getRecoveryLinkSuccess

  return (
    <AppFormInput
      register={register('email', {
        disabled: getRecoveryLinkSuccess,
        required: t('common.validation.required'),
        validate: value => isEmailValid(value) || t('common.validation.invalid'),
      })}
      label={t('common.email.label')}
      placeholder={t('common.email.placeholder')}
      maxLength={EMAIL_MAX_LENGTH}
      autoComplete="off"
      spellCheck={false}
      disabled={isDisabled}
      error={String(error || '')}
      errorTooltip
    />
  )
}

export default EmailInput
