import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Segment } from 'semantic-ui-react'

import {
  displaySnackBar,
  parseApiErrors,
  getAccountStatus,
  setLoggedIn,
  getLocalLastUserConfig,
  startUserSocket,
} from 'client/services'

import {
  FormName,
  AuthenticationFormValues,
  RegisterFormValues,
  DEFAULT_LANG,
  DEFAULT_THEME,
  RecoverPasswordFormValues,
} from 'client/utils'

import { SectionContainer } from 'client/components'
import { useAuthenticateUser, useRegisterUser, useGetRecoveryLink } from 'client/api'
import { useAppContext, usePage } from 'client/hooks'
import { startRecoverEmailSocket, killRecoverEmailSocket } from 'client/services'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'
import RecoverPasswordForm from './RecoverPasswordForm/recover-password-form'

import styles from './auth-page.module.scss'
import logoImg from 'src/client/assets/logo.png'

const AuthPage = () => {
  const { i18n } = useTranslation()
  const dispatch = useDispatch()
  const { redirectQuestionId, setRedirectQuestionId, setIsRecoverPassFieldEnabled } =
    useAppContext()
  const { navigateTo } = usePage()

  const [activeForm, setActiveForm] = useState<'LOGIN' | 'REGISTER' | 'RECOVER'>('LOGIN')
  const [regisApiErrors, setRegisApiErrors] = useState(null)

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser({
    authType: 'CREDENTIALS',
    onSuccess: data => {
      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)
      setLoggedIn(dispatch, data.user, getAccountStatus(data.user))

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
      setLoggedIn(dispatch, data.user, getAccountStatus(data.user))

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

  const handleRegistration = (values: RegisterFormValues) => {
    if (isLoading) return Promise.reject()
    return register(values).catch(() => null)
  }

  const handleLogin = (values: AuthenticationFormValues) => {
    if (isLoading) {
      return Promise.reject()
    }
    return authenticate({
      credentials: values,
    }).catch(() => null)
  }

  const handleGetRecoveryLink = (values: RecoverPasswordFormValues) => {
    if (isLoading) return Promise.reject()
    return getRecoveryLink(values).then(
      data => {
        startRecoverEmailSocket(values.email, setIsRecoverPassFieldEnabled)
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

  const handleUpdatePassword = (values: RecoverPasswordFormValues) => {}

  const isLoading = isAuthenticating || isRegistering || isGettingRecoveryLink

  return (
    <div className={styles.authPage}>
      {activeForm === 'REGISTER' && (
        <div>
          <SectionContainer name={FormName.RegistrationForm}>
            <Segment basic>
              <RegisterForm
                handleRegistration={handleRegistration}
                isLoading={isLoading}
                regisApiErrors={regisApiErrors}
                setRegisApiErrors={setRegisApiErrors}
                setActiveForm={setActiveForm}
              />
            </Segment>
          </SectionContainer>
        </div>
      )}
      {activeForm === 'LOGIN' && (
        <div>
          <SectionContainer name={FormName.AuthenticationForm}>
            <Segment basic>
              <div className={styles.imageContainer}>
                <img src={logoImg} />
              </div>
              <LoginForm
                handleLogin={handleLogin}
                isLoading={isLoading}
                setActiveForm={setActiveForm}
              />
            </Segment>
          </SectionContainer>
        </div>
      )}
      {activeForm === 'RECOVER' && (
        <div>
          <SectionContainer name={FormName.RecoverPasswordForm}>
            <Segment basic>
              <div className={styles.imageContainer}>
                <img src={logoImg} />
              </div>
              <RecoverPasswordForm
                handleGetRecoveryLink={handleGetRecoveryLink}
                handleUpdatePassword={handleUpdatePassword}
                isLoading={isLoading}
                regisApiErrors={regisApiErrors}
                setRegisApiErrors={setRegisApiErrors}
                setActiveForm={setActiveForm}
              />
            </Segment>
          </SectionContainer>
        </div>
      )}
    </div>
  )
}

export default AuthPage
