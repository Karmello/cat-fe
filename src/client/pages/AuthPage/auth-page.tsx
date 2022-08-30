import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { Filter } from 'atw-shared/utils'
import { SectionContainer } from 'client/components'
import { usePage, useApiDataMapper } from 'client/hooks'
import { useAuthenticateUser, useRegisterUser } from 'client/api'
import { setFormState, setUser, setAccountStatus } from 'client/store/actions'

import {
  FormName,
  AuthenticationFormValues,
  RegisterFormValues,
  PageKey,
} from 'client/utils'

import LoginForm from './login-form'
import RegisterForm from './register-form'

const AuthPage = () => {
  const { navigateTo } = usePage()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { parseApiErrors, getAccountStatus } = useApiDataMapper()

  const [loginApiError, setLoginApiError] = useState<string>('')
  const [regisApiErrors, setRegisApiErrors] = useState(null)

  useEffect(() => setLoginApiError(''), [])

  const { mutateAsync: authenticate } = useAuthenticateUser()
  const { mutateAsync: register } = useRegisterUser()

  const handleRegistration = (values: RegisterFormValues) => {
    dispatch(setFormState(FormName.RegistrationForm, values))
    return register().then(
      data => {
        dispatch(setUser(data))
        dispatch(setAccountStatus(getAccountStatus(data)))
        dispatch(
          setFormState(FormName.BrowseQuestionsForm, {
            filter: Filter.NotAnswered,
          })
        )
        navigateTo(PageKey.HomePage)
      },
      err => {
        setRegisApiErrors(parseApiErrors(err))
      }
    )
  }

  const handleLogin = (values: AuthenticationFormValues) => {
    dispatch(setFormState(FormName.AuthenticationForm, values))
    return authenticate().then(
      () => {
        navigateTo(PageKey.HomePage)
      },
      err => {
        setLoginApiError(err)
      }
    )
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
