import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  displaySnackBar,
  parseApiErrors,
  getLocalLastUserConfig,
  startUserSocket,
  getAssetUrl,
} from 'client/services'

import {
  FormName,
  AuthenticationFormValues,
  RegisterFormValues,
  DEFAULT_LANG,
  DEFAULT_THEME,
  RecoverPasswordFormValues,
} from 'client/utils'

import {
  useAuthenticateUser,
  useRegisterUser,
  useGetRecoveryLink,
  useRecoverPassword,
} from 'client/api'

import { Filter } from 'atw-shared/utils'
import { SectionContainer } from 'client/ui-building-blocks'
import { useAppContext, usePage } from 'client/hooks'
import { startRecoverEmailSocket } from 'client/services'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'
import RecoverPasswordForm from './RecoverPasswordForm/recover-password-form'

import styles from './auth-page.module.scss'

const AuthPage = () => {
  const { t, i18n } = useTranslation()
  const { navigateTo } = usePage()

  const {
    redirectQuestionId,
    setRedirectQuestionId,
    recoverPassToken,
    setRecoverPassToken,
    setBrowseQuestionsPageState,
    setAuthUser,
  } = useAppContext()

  const [activeForm, setActiveForm] = useState<FormName>(FormName.AuthenticationForm)

  const [regisApiErrors, setRegisApiErrors] = useState(null)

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

  const { mutateAsync: register, isLoading: isRegistering } = useRegisterUser({
    onSuccess: data => {
      if (data.user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, tabKey: Filter.NotAnswered }))
      }

      setAuthUser(data.user)
      startUserSocket(data.user._id.toString())

      if (redirectQuestionId) {
        navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        setRedirectQuestionId(null)
      } else {
        navigateTo({ path: '/profile?_id=' + data.user._id })
      }
    },
    onError: err => {
      if (err?.valErr) setRegisApiErrors(parseApiErrors(err.valErr))
    },
  })

  const { mutateAsync: getRecoveryLink, isLoading: isGettingRecoveryLink } =
    useGetRecoveryLink()

  const { mutateAsync: recoverPassword, isLoading: isRecoveringPassword } =
    useRecoverPassword()

  const handleRegistration = (values: RegisterFormValues) => {
    if (isLoading) return
    return register(values).catch(() => null)
  }

  const handleLogin = (values: AuthenticationFormValues) => {
    if (isLoading) return
    return authenticate({
      credentials: values,
    }).catch(() => null)
  }

  const handleGetRecoveryLink = (values: RecoverPasswordFormValues) => {
    if (isLoading) return
    return getRecoveryLink(values).then(
      data => {
        startRecoverEmailSocket(values.email, setRecoverPassToken)
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      err => {
        if (err?.valErr) {
          setRegisApiErrors(parseApiErrors(err?.valErr))
        }
      }
    )
  }

  const handleRecoverPassword = (formValues: RecoverPasswordFormValues) => {
    if (isLoading) return
    return recoverPassword({ formValues, token: recoverPassToken }).then(
      data => {
        setRecoverPassToken('')
        setActiveForm(FormName.AuthenticationForm)
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      err => {
        if (err?.valErr) {
          setRegisApiErrors(parseApiErrors(err?.valErr))
        }
      }
    )
  }

  const sectionContainerConfig = useMemo(() => {
    return {
      [FormName.AuthenticationForm]: {
        iconName: 'user circle',
        title: t('authPage.login.header'),
      },
      [FormName.RegistrationForm]: {
        iconName: 'user plus',
        title: t('authPage.register.header'),
      },
      [FormName.RecoverPasswordForm]: {
        iconName: 'unlock',
        title: t('authPage.recover.header'),
      },
    }
  }, [t])

  const isLoading =
    isAuthenticating || isRegistering || isGettingRecoveryLink || isRecoveringPassword

  return (
    <div className={styles.container}>
      <SectionContainer {...sectionContainerConfig[activeForm]}>
        {activeForm !== FormName.RegistrationForm && (
          <div className={styles.imageContainer}>
            <img src={getAssetUrl('logo.png')} alt="logo" width="231px" height="250px" />
          </div>
        )}
        <div className={styles.formContainer}>
          {activeForm == FormName.AuthenticationForm && (
            <LoginForm
              handleLogin={handleLogin}
              isLoading={isLoading}
              setActiveForm={setActiveForm}
            />
          )}
          {activeForm === FormName.RegistrationForm && (
            <RegisterForm
              handleRegistration={handleRegistration}
              isLoading={isLoading}
              regisApiErrors={regisApiErrors}
              setRegisApiErrors={setRegisApiErrors}
              setActiveForm={setActiveForm}
            />
          )}
          {activeForm === FormName.RecoverPasswordForm && (
            <RecoverPasswordForm
              handleGetRecoveryLink={handleGetRecoveryLink}
              handleRecoverPassword={handleRecoverPassword}
              isLoading={isLoading}
              regisApiErrors={regisApiErrors}
              setRegisApiErrors={setRegisApiErrors}
              setActiveForm={setActiveForm}
            />
          )}
        </div>
      </SectionContainer>
    </div>
  )
}

export default AuthPage
