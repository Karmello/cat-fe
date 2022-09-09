import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Divider, Message, Segment } from 'semantic-ui-react'

import { SectionContainer } from 'client/components'
import { usePage, useApiDataMapper, useSnackBar } from 'client/hooks'
import { useAuthenticateUser, useRegisterUser } from 'client/api'
import { setFormState } from 'client/store/actions'
import { setLoggedIn } from 'client/hooks/useStoreData'

import { FormName, AuthenticationFormValues, RegisterFormValues } from 'client/utils'

import LoginForm from './login-form'
import RegisterForm from './register-form'
import RegisterForm2 from './register-form-2'

import styles from './styles.module.css'

const AuthPage = () => {
  const { navigateTo } = usePage()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { parseApiErrors } = useApiDataMapper()
  const { displaySnackBar } = useSnackBar()
  const [regisApiErrors, setRegisApiErrors] = useState(null)

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser({
    authType: 'CREDENTIALS',
    onSuccess: data => {
      setLoggedIn(data.user)
      navigateTo({ path: '/profile?_id=' + data.user._id })
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const { mutateAsync: register, isLoading: isRegistering } = useRegisterUser({
    onSuccess: data => {
      setLoggedIn(data.user)
      navigateTo({ path: '/profile?_id=' + data.user._id })
    },
    onError: err => {
      if (err?.valErr) setRegisApiErrors(parseApiErrors(err.valErr))
    },
  })

  const handleRegistration = (values: RegisterFormValues) => {
    if (isAuthenticating) return Promise.reject()
    dispatch(setFormState(FormName.RegistrationForm, values))
    return register()
  }

  const handleLogin = (values: AuthenticationFormValues) => {
    if (isRegistering) return Promise.reject()
    dispatch(setFormState(FormName.AuthenticationForm, values))
    return authenticate()
  }

  const registerForm = (
    <RegisterForm
      handleRegistration={handleRegistration}
      regisApiErrors={regisApiErrors}
      setRegisApiErrors={setRegisApiErrors}
    />
  )

  return (
    <div className={styles.authPage}>
      <div>
        <SectionContainer name={FormName.RegistrationForm} noTopSpacing>
          <Segment basic>
            <Message info content={t('authPage.register.info')} />
            <Divider hidden />
            {/* {registerForm} */}
            <RegisterForm2
              handleRegistration={handleRegistration}
              regisApiErrors={regisApiErrors}
              setRegisApiErrors={setRegisApiErrors}
            />
          </Segment>
        </SectionContainer>
      </div>
      <div>
        <SectionContainer name={FormName.AuthenticationForm} noTopSpacing>
          <Segment basic>
            <LoginForm handleLogin={handleLogin} />
          </Segment>
        </SectionContainer>
      </div>
    </div>
  )
}

export default AuthPage
