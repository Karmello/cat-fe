import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import {
  FormName,
  AuthenticationFormValues,
  RegisterFormValues,
  PageKey,
} from 'client/utils'

import { SectionContainer } from 'client/components'
import { getHandleApiErrorMethod } from 'client/helpers'
import { authenticateUserRequest, registerUserRequest } from 'client/http'
import { usePage } from 'client/hooks'

import LoginForm from './login-form'
import RegisterForm from './register-form'

const AuthPage = () => {
  const { navigateTo } = usePage()
  const { t } = useTranslation()

  const [loginApiError, setLoginApiError] = useState<string>('')
  const [regisApiErrors, setRegisApiErrors] = useState(null)

  useEffect(() => setLoginApiError(''), [])

  const handleRegistration = (values: RegisterFormValues) => {
    return registerUserRequest(values)
      .then(() => {
        navigateTo(PageKey.HomePage)
      })
      .catch(getHandleApiErrorMethod(setRegisApiErrors))
  }

  const handleLogin = (values: AuthenticationFormValues) => {
    return authenticateUserRequest(values)
      .then(() => {
        navigateTo(PageKey.HomePage)
      })
      .catch(err => setLoginApiError(err.response.data))
  }

  const registerForm = (
    <RegisterForm
      handleRegistration={handleRegistration}
      regisApiErrors={regisApiErrors}
      setRegisApiErrors={setRegisApiErrors}
    />
  )

  const loginForm = (
    <LoginForm
      handleLogin={handleLogin}
      loginApiError={loginApiError}
      setLoginApiError={setLoginApiError}
    />
  )

  return (
    <Grid columns={2} stackable>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <SectionContainer name={FormName.RegistrationForm} noTopSpacing>
              <Segment basic>
                <Message info content={t('authPage.register.info')} />
                <Divider hidden />
                {registerForm}
              </Segment>
            </SectionContainer>
          </Grid.Column>
        </Grid>
      </Grid.Column>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <SectionContainer name={FormName.AuthenticationForm} noTopSpacing>
              <Segment basic>{loginForm}</Segment>
            </SectionContainer>
          </Grid.Column>
        </Grid>
      </Grid.Column>
    </Grid>
  )
}

export default AuthPage
