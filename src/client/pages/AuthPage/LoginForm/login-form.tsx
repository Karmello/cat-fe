import { FormProvider, useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'
import { isEmpty } from 'lodash'

import { Filter } from 'atw-shared/utils'
import { useAuthenticateUser } from 'client/api'
import { getLocalLastUserConfig, startUserSocket, displaySnackBar } from 'client/services'
import { useAppContext, usePage } from 'client/hooks'

import {
  DEFAULT_LANG,
  DEFAULT_THEME,
  FormName,
  AuthenticationFormValues,
} from 'client/utils'

import UsernameInput from './fields/username-input'
import PasswordInput from './fields/password-input'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  setActiveForm: (name: FormName) => void
}

const LoginForm = ({ setActiveForm }: Props) => {
  const { t, i18n } = useTranslation()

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

  const form = useForm<AuthenticationFormValues>({
    mode: 'onChange',
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const {
    handleSubmit,
    setValue,
    formState: { errors, isDirty },
  } = form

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

  const onSubmit = handleSubmit(async data => {
    return authenticate({
      credentials: data,
    }).catch(() => null)
  })

  return (
    <FormProvider {...form}>
      <Form onSubmit={onSubmit}>
        <UsernameInput isLoading={isAuthenticating} />
        <Divider hidden />
        <PasswordInput isLoading={isAuthenticating} />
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
      <p className={classNames(globalStyles.centered, globalStyles.text)}>
        {t('authPage.login.dontHaveAnAccount')}
      </p>
      <div className={classNames(globalStyles.centered, globalStyles.marginTop)}>
        <Button
          className={globalStyles.tertiaryBtn}
          onClick={onRegisterClick}
          disabled={isAuthenticating}
        >
          {t('authPage.login.register')}
        </Button>
      </div>
    </FormProvider>
  )
}

export default LoginForm
