import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'

import { AppDivider, AppFormInput, AppParagraph } from 'client/ui-building-blocks'
import { Form } from 'client/semantic-imports'
import { PASSWORD_MAX_LENGTH } from 'atw-shared/utils'

import globalStyles from 'client/styles/globals.module.scss'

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
      <div className={globalStyles.passwordInput}>
        <AppFormInput
          id="login-form-username-input"
          register={register('password', {
            required: t('common.validation.required'),
          })}
          type="password"
          placeholder={errors.password?.message as string}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="current-password"
          spellCheck={false}
        />
      </div>
    )
  }, [register, t, errors])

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
      error={Boolean(errors.password?.message)}
    />
  )
}

export default PasswordInput
