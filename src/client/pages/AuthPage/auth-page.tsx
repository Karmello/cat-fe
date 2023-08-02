import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Segment } from 'semantic-ui-react'

import { SectionContainer } from 'client/components'
import { usePage, useApiDataMapper, useSnackBar, useStoreData } from 'client/hooks'
import { useAuthenticateUser, useRegisterUser } from 'client/api'

import { FormName, AuthenticationFormValues, RegisterFormValues } from 'client/utils'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './auth-page.module.scss'

const AuthPage = () => {
  const dispatch = useDispatch()
  const { navigateTo } = usePage()
  const { parseApiErrors, getAccountStatus } = useApiDataMapper()
  const { displaySnackBar } = useSnackBar()
  const { setLoggedIn } = useStoreData()

  const [activeForm, setActiveForm] = useState<'LOGIN' | 'REGISTER'>('LOGIN')
  const [regisApiErrors, setRegisApiErrors] = useState(null)

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser({
    authType: 'CREDENTIALS',
    onSuccess: data => {
      setLoggedIn(dispatch, data.user, getAccountStatus(data.user))
      navigateTo({ path: '/home' })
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
      navigateTo({ path: '/profile?_id=' + data.user._id })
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
