import { useEffect, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'semantic-ui-react'

import { PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH } from 'atw-shared/utils'
import { hasCredentialAllCharsValid } from 'atw-shared/validation'
import { displaySnackBar, parseApiErrors } from 'client/services'
import { useUpdatePassword } from 'client/api'
import { UpdatePasswordFormValues } from 'client/utils'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './change-password-form.module.scss'

const ChangePasswordForm = () => {
  const { t } = useTranslation()

  const [showCurrentPassword, setShowCurrentPassword] = useState<boolean>(false)
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false)
  const [apiErrors, setApiErrors] = useState(null)

  const { mutateAsync: updatePassword, isLoading: isUpdatingPassword } =
    useUpdatePassword()

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    setError,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      currentPassword: '',
      newPassword: '',
    },
  })

  const onShowCurrentPasswordIconClick = useCallback(() => {
    setShowCurrentPassword(!showCurrentPassword)
  }, [showCurrentPassword])

  const onShowNewPasswordIconClick = useCallback(() => {
    setShowNewPassword(!showNewPassword)
  }, [showNewPassword])

  const currentPasswordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('currentPassword', {
            required: t('common.validation.required'),
          })}
          type={!showCurrentPassword && 'password'}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="off"
        />
        <i
          className={showCurrentPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowCurrentPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showCurrentPassword, onShowCurrentPasswordIconClick])

  const newPasswordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('newPassword', {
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
  }, [register, t, showNewPassword, onShowNewPasswordIconClick])

  const onSubmit = handleSubmit(data => {
    return updatePassword(data).then(
      data => {
        reset()
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      err => {
        if (err?.valErr) {
          setApiErrors(parseApiErrors(err?.valErr))
        }
      }
    )
  })

  const onClearBtnClick = () => {
    if (!isUpdatingPassword) {
      reset()
      setApiErrors(null)
    }
  }

  useEffect(() => {
    if (apiErrors) {
      Object.keys(apiErrors).forEach((key: keyof UpdatePasswordFormValues) => {
        setError(key, {
          message: t(`apiValidationErrors.${apiErrors[key]}`),
        })
      })
    }
  }, [t, apiErrors, setError])

  return (
    <div className={styles.container}>
      <Form onSubmit={onSubmit}>
        <Form.Input
          control={currentPasswordInput}
          label={t('settingsPage.password.fields.currentPassword')}
          disabled={isUpdatingPassword}
          error={
            errors.currentPassword
              ? { content: errors.currentPassword.message, pointing: 'below' }
              : null
          }
        />
        <Divider hidden />
        <Form.Input
          control={newPasswordInput}
          label={t('common.password.newPassword')}
          disabled={isUpdatingPassword}
          error={
            errors.newPassword
              ? { content: errors.newPassword.message, pointing: 'below' }
              : null
          }
        />
        <Divider section hidden />
        <div className={globalStyles.centered}>
          <Button
            className={globalStyles.primaryBtn}
            type="submit"
            disabled={!isDirty}
            loading={isUpdatingPassword}
          >
            {t('common.buttons.save')}
          </Button>
          <Button
            className={globalStyles.secondaryBtn}
            content={t('common.buttons.clear')}
            disabled={!isDirty || isUpdatingPassword}
            onClick={e => {
              e.preventDefault()
              onClearBtnClick()
            }}
          />
        </div>
      </Form>
    </div>
  )
}

export default ChangePasswordForm
