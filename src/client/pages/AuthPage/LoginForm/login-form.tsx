import { useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'
import { isEmpty } from 'lodash'

import { USERNAME_MAX_LENGTH, PASSWORD_MAX_LENGTH, Filter } from 'atw-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME, FormName } from 'client/utils'
import { useAuthenticateUser } from 'client/api'
import { getLocalLastUserConfig, startUserSocket, displaySnackBar } from 'client/services'
import { useAppContext, usePage } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  setActiveForm: (name: FormName) => void
}

const LoginForm = ({ setActiveForm }: Props) => {
  const { t, i18n } = useTranslation()

  const [showPassword, setShowPassword] = useState<boolean>(false)

  const {
    setBrowseQuestionsPageState,
    setAuthUser,
    redirectQuestionId,
    setRedirectQuestionId,
  } = useAppContext()

  const { navigateTo } = usePage()

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser({
    authType: 'CREDENTIALS',
    onSuccess: data => {
      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (data.user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, tabKey: Filter.NotAnswered }))
      }

      setAuthUser(data.user)
      startUserSocket(data.user._id.toString())

      if (redirectQuestionId) {
        navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        setRedirectQuestionId(null)
      } else {
        navigateTo({ path: '/home' })
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isDirty },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const onClearClick = () => {
    setValue('username', '', { shouldDirty: true, shouldValidate: true })
    setValue('password', '', { shouldDirty: true, shouldValidate: true })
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

  const onSubmit = handleSubmit(async data => {
    return authenticate({
      credentials: data,
    }).catch(() => null)
  })

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
        })}
        placeholder={errors.username?.message}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="off"
        spellCheck="false"
      />
    )
  }, [register, t, errors])

  const passwordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          id="login-form-username-input"
          {...register('password', {
            required: t('common.validation.required'),
          })}
          type={showPassword ? 'text' : 'password'}
          placeholder={errors.password?.message}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="current-password"
          spellCheck="false"
        />
        <i
          className={showPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showPassword, onShowPasswordIconClick, errors])

  return (
    <>
      <Form onSubmit={onSubmit}>
        <Form.Input
          control={usernameInput}
          label={t('authPage.login.fields.username')}
          disabled={isAuthenticating}
          error={Boolean(errors.username?.message)}
        />
        <Divider hidden />
        <Form.Input
          control={passwordInput}
          label={t('authPage.login.fields.password')}
          disabled={isAuthenticating}
          error={Boolean(errors.password?.message)}
        />
        <Divider hidden />
        <div className={globalStyles.centered}>
          <Button
            className={globalStyles.secondaryBtn}
            content={t('common.buttons.clear')}
            disabled={isAuthenticating || !isDirty}
            onClick={onClearClick}
          />
          <Button
            className={globalStyles.primaryBtn}
            type="submit"
            loading={isAuthenticating}
            disabled={!isDirty || !isEmpty(errors)}
            content={t('common.buttons.submit')}
          />
        </div>
      </Form>
      <Divider hidden />
      <Divider />
      <div className={classNames(globalStyles.centered, globalStyles.marginTop)}>
        <Button
          className={globalStyles.tertiaryBtn}
          onClick={onForgotPasswordClick}
          disabled={isAuthenticating}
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
          disabled={isAuthenticating}
        >
          {t('authPage.login.register')}
        </Button>
      </div>
    </>
  )
}

export default LoginForm
