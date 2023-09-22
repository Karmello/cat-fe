import { useEffect, useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import {
  EMAIL_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from 'atw-shared/utils'

import { hasCredentialAllCharsValid, isEmailValid } from 'atw-shared/validation'
import { FormName, RecoverPasswordFormValues } from 'client/utils'
import { parseApiErrors } from 'client/services'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  handleGetRecoveryLink: (data: RecoverPasswordFormValues) => Promise<unknown>
  handleRecoverPassword: (data: RecoverPasswordFormValues) => Promise<unknown>
  isLoading: boolean
  setActiveForm: (name: FormName) => void
}

const RecoverPasswordForm = ({
  handleGetRecoveryLink,
  handleRecoverPassword,
  isLoading,
  setActiveForm,
}: Props) => {
  const [apiErrors, setApiErrors] = useState(null)
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false)

  const { t } = useTranslation()
  const { recoverPassToken, setRecoverPassToken } = useAppContext()

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    setError,
  } = useForm<RecoverPasswordFormValues, undefined, RecoverPasswordFormValues>({
    mode: 'onChange',
    defaultValues: {
      email: '',
      newPassword: '',
    },
  })

  const onClearClick = () => {
    reset()
    setApiErrors(null)
  }

  const onCloseClick = () => {
    setRecoverPassToken('')
    setActiveForm(FormName.AuthenticationForm)
    window.scrollTo(0, 0)
  }

  const onShowNewPasswordIconClick = useCallback(() => {
    setShowNewPassword(!showNewPassword)
  }, [showNewPassword])

  useEffect(() => {
    if (apiErrors) {
      Object.keys(apiErrors).forEach((key: keyof RecoverPasswordFormValues) => {
        setError(key, {
          message: t(`apiValidationErrors.${apiErrors[key]}`),
        })
      })
    }
  }, [t, apiErrors, setError])

  const emailInput = useCallback(() => {
    return (
      <input
        {...register('email', {
          disabled: !!recoverPassToken,
          required: t('common.validation.required'),
          validate: value => isEmailValid(value) || t('common.validation.invalid'),
        })}
        placeholder={t('common.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
        autoComplete="off"
        type="email"
      />
    )
  }, [register, t, recoverPassToken])

  const newPasswordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('newPassword', {
            disabled: !recoverPassToken,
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
          type={!showNewPassword && 'password'}
          placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="off"
        />
        <i
          className={showNewPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowNewPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showNewPassword, onShowNewPasswordIconClick, recoverPassToken])

  const handleApiError = err => {
    if (err?.valErr) {
      setApiErrors(parseApiErrors(err?.valErr))
    }
  }

  return (
    <Form
      onSubmit={handleSubmit(data => {
        return !recoverPassToken
          ? handleGetRecoveryLink(data).catch(handleApiError)
          : handleRecoverPassword(data).catch(handleApiError)
      })}
    >
      <Form.Input
        control={emailInput}
        label={t('common.email.label')}
        disabled={isLoading || !!recoverPassToken}
        error={errors.email ? { content: errors.email.message, pointing: 'below' } : null}
      />
      <Divider hidden />
      <Form.Input
        control={newPasswordInput}
        label={t('common.password.newPassword')}
        disabled={isLoading || !recoverPassToken}
        error={
          errors.newPassword
            ? { content: errors.newPassword.message, pointing: 'below' }
            : null
        }
      />
      <Divider hidden />
      <div className={globalStyles.centered}>
        <Button
          type="reset"
          content={t('common.buttons.clear')}
          onClick={onClearClick}
          className={globalStyles.secondaryBtn}
          disabled={isLoading || !isDirty}
        />
        <Button type="submit" loading={isLoading} className={globalStyles.primaryBtn}>
          {recoverPassToken ? t('common.buttons.save') : t('common.buttons.submit')}
        </Button>
      </div>
      <Divider hidden />
      <Divider />
      <div className={globalStyles.centered}>
        <Button
          disabled={isLoading}
          className={globalStyles.secondaryBtn}
          onClick={onCloseClick}
        >
          {t('common.buttons.back')}
        </Button>
      </div>
    </Form>
  )
}

export default RecoverPasswordForm
