import { useEffect, useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import {
  EMAIL_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from 'atw-shared/utils'

import { hasCredentialAllCharsValid, isEmailValid } from 'atw-shared/validation'
import { RecoverPasswordFormValues } from 'client/utils'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  handleGetRecoveryLink: (data: RecoverPasswordFormValues) => Promise<unknown>
  handleUpdatePassword: (data: RecoverPasswordFormValues) => Promise<unknown>
  isLoading: boolean
  regisApiErrors: RecoverPasswordFormValues
  setRegisApiErrors: (errors: RecoverPasswordFormValues) => void
  setActiveForm: (name: 'LOGIN') => void
}

const RecoverPasswordForm = ({
  handleGetRecoveryLink,
  handleUpdatePassword,
  isLoading,
  regisApiErrors,
  setRegisApiErrors,
  setActiveForm,
}: Props) => {
  const { t } = useTranslation()
  const { isRecoverPassFieldEnabled, setIsRecoverPassFieldEnabled } = useAppContext()

  const [showNewPassword, setShowNewPassword] = useState<boolean>(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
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
    setRegisApiErrors(null)
  }

  const onCloseClick = () => {
    setIsRecoverPassFieldEnabled(false)
    setActiveForm('LOGIN')
    window.scrollTo(0, 0)
  }

  const onShowNewPasswordIconClick = useCallback(() => {
    setShowNewPassword(!showNewPassword)
  }, [showNewPassword])

  useEffect(() => {
    if (regisApiErrors) {
      Object.keys(regisApiErrors).forEach((key: keyof RecoverPasswordFormValues) => {
        setError(key, {
          message: t(`apiValidationErrors.${regisApiErrors[key]}`),
        })
      })
    }
  }, [t, regisApiErrors, setError])

  const emailInput = useCallback(() => {
    return (
      <input
        {...register('email', {
          disabled: isRecoverPassFieldEnabled,
          required: t('common.validation.required'),
          validate: value => isEmailValid(value) || t('common.validation.invalid'),
        })}
        placeholder={t('common.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
        autoComplete="off"
        type="email"
      />
    )
  }, [register, t, isRecoverPassFieldEnabled])

  const newPasswordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('newPassword', {
            disabled: !isRecoverPassFieldEnabled,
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
              hasCredentialAllCharsValid(value) || t('common.validation.invalidChars'),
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
  }, [
    register,
    t,
    showNewPassword,
    onShowNewPasswordIconClick,
    isRecoverPassFieldEnabled,
  ])

  return (
    <Form
      onSubmit={handleSubmit(data => {
        return !isRecoverPassFieldEnabled
          ? handleGetRecoveryLink(data)
          : handleUpdatePassword(data)
      })}
    >
      <Form.Input
        control={emailInput}
        label={t('common.email.label')}
        disabled={isLoading || isRecoverPassFieldEnabled}
        error={errors.email ? { content: errors.email.message, pointing: 'below' } : null}
      />
      <Divider hidden />
      <Form.Input
        control={newPasswordInput}
        label={t('common.password.newPassword')}
        disabled={isLoading || !isRecoverPassFieldEnabled}
        error={
          errors.newPassword
            ? { content: errors.newPassword.message, pointing: 'below' }
            : null
        }
      />
      <Divider hidden />
      <div className={globalStyles.centered}>
        <Button type="submit" loading={isLoading} className={globalStyles.primaryBtn}>
          {isRecoverPassFieldEnabled
            ? t('common.buttons.save')
            : t('authPage.recover.submit')}
        </Button>
        <Button
          type="reset"
          content={t('authPage.recover.clear')}
          onClick={onClearClick}
          className={globalStyles.secondaryBtn}
          disabled={isLoading}
        />
      </div>
      <Divider hidden />
      <Divider />
      <div className={globalStyles.centered}>
        <Button
          disabled={isLoading}
          className={globalStyles.secondaryBtn}
          onClick={onCloseClick}
        >
          {t('common.buttons.close')}
        </Button>
      </div>
    </Form>
  )
}

export default RecoverPasswordForm
