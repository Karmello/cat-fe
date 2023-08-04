import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Segment } from 'semantic-ui-react'

import {
  displaySnackBar,
  parseApiErrors,
  getAccountStatus,
  setLoggedIn,
  getLocalLastUserConfig,
  initSocket,
} from 'client/services'

import { SectionContainer } from 'client/components'
import { useAuthenticateUser, useRegisterUser } from 'client/api'
import { useAppContext, usePage } from 'client/hooks'

import {
  FormName,
  AuthenticationFormValues,
  RegisterFormValues,
  DEFAULT_LANG,
  DEFAULT_THEME,
  State,
} from 'client/utils'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './auth-page.module.scss'

const AuthPage = () => {
  const { i18n } = useTranslation()
  const dispatch = useDispatch()
  const { redirectQuestionId, setRedirectQuestionId } = useAppContext()
  const { navigateTo } = usePage()

  const [activeForm, setActiveForm] = useState<'LOGIN' | 'REGISTER'>('LOGIN')
  const [regisApiErrors, setRegisApiErrors] = useState(null)

  // const { API_PATH } = useSelector((state: State) => state.environment)

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser({
    authType: 'CREDENTIALS',
    onSuccess: data => {
      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)
      setLoggedIn(dispatch, data.user, getAccountStatus(data.user))

      // initSocket(dispatch, navigateTo, API_PATH, data.user._id.toString())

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

      // initSocket(dispatch, navigateTo, API_PATH, data.user._id.toString())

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

  const handleRegistration = (values: RegisterFormValues) => {
    if (isAuthenticating) return Promise.reject()
    return register(values).catch(() => null)
  }

  const handleLogin = (values: AuthenticationFormValues) => {
    if (isRegistering) {
      return Promise.reject()
    }
    return authenticate({
      credentials: values,
    }).catch(() => null)
  }

  return (
    <div className={styles.authPage}>
      {activeForm === 'REGISTER' && (
        <div>
          <SectionContainer name={FormName.RegistrationForm} noTopSpacing>
            <Segment basic>
              <RegisterForm
                handleRegistration={handleRegistration}
                isLoading={isRegistering}
                regisApiErrors={regisApiErrors}
                setRegisApiErrors={setRegisApiErrors}
                setActiveForm={setActiveForm}
              />
            </Segment>
          </SectionContainer>
        </div>
      )}
      {activeForm === 'LOGIN' && (
        <div className={globalStyles.verticallyCentered}>
          <SectionContainer name={FormName.AuthenticationForm} noTopSpacing>
            <Segment basic>
              <LoginForm
                handleLogin={handleLogin}
                isLoading={isAuthenticating}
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
