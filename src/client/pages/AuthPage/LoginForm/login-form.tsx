import { useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { USERNAME_MAX_LENGTH, PASSWORD_MAX_LENGTH } from 'atw-shared/utils'
import { AuthenticationFormValues, FormName } from 'client/utils'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  handleLogin: (values: AuthenticationFormValues) => void
  isLoading: boolean
  setActiveForm: (name: FormName) => void
}

const LoginForm = ({ handleLogin, isLoading, setActiveForm }: Props) => {
  const { t } = useTranslation()

  const [showPassword, setShowPassword] = useState<boolean>(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const onClearClick = () => {
    reset()
  }

  const onForgotPasswordClick = () => {
    setActiveForm(FormName.RecoverPasswordForm)
    window.scrollTo(0, 0)
  }

  const onRegisterClick = () => {
    setActiveForm(FormName.RegistrationForm)
    window.scrollTo(0, 0)
  }

  const onShowPasswordIconClick = useCallback(() => {
    setShowPassword(!showPassword)
  }, [showPassword])

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
        })}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="off"
      />
    )
  }, [register, t])

  const passwordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('password', {
            required: t('common.validation.required'),
          })}
          type={!showPassword && 'password'}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="off"
        />
        <i
          className={showPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showPassword, onShowPasswordIconClick])

  return (
    <>
      <Form
        onSubmit={handleSubmit(data => {
          return handleLogin(data)
        })}
      >
        <Form.Input
          control={usernameInput}
          label={t('authPage.login.fields.username')}
          disabled={isLoading}
          error={
            errors.username
              ? { content: errors.username.message, pointing: 'below' }
              : null
          }
        />
        <Divider hidden />
        <Form.Input
          control={passwordInput}
          label={t('authPage.login.fields.password')}
          disabled={isLoading}
          error={
            errors.password
              ? { content: errors.password.message, pointing: 'below' }
              : null
          }
        />
        <Divider hidden />
        <div className={globalStyles.centered}>
          <Button
            className={globalStyles.secondaryBtn}
            type="reset"
            content={t('authPage.login.clear')}
            onClick={onClearClick}
            disabled={isLoading}
          />
          <Button className={globalStyles.primaryBtn} type="submit" loading={isLoading}>
            {t('authPage.login.submit')}
          </Button>
        </div>
      </Form>
      <Divider hidden />
      <Divider />
      <div className={classNames(globalStyles.centered, globalStyles.marginTop)}>
        <Button
          className={globalStyles.tertiaryBtn}
          onClick={onForgotPasswordClick}
          disabled={isLoading}
        >
          {t('authPage.login.forgotPassword')}
        </Button>
      </div>
      <Divider />
      <Divider hidden />
      <div className={classNames(globalStyles.centered, globalStyles.text)}>
        {t('authPage.login.dontHaveAnAccount')}
      </div>
      <div className={classNames(globalStyles.centered, globalStyles.marginTop)}>
        <Button
          className={globalStyles.tertiaryBtn}
          onClick={onRegisterClick}
          disabled={isLoading}
        >
          {t('authPage.login.register')}
        </Button>
      </div>
    </>
  )
}

export default LoginForm
