import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { X_AUTH_TOKEN, AccountStatus, Filter } from 'atw-shared/utils'
import { SectionContainer } from 'client/components'
import { usePage, useApiDataMapper, useLocalStorage } from 'client/hooks'
import { useAuthenticateUser, useRegisterUser } from 'client/api'

import {
  FormName,
  AuthenticationFormValues,
  RegisterFormValues,
  PageKey,
} from 'client/utils'

import {
  setFormState,
  resetFormState,
  setSettingsPageTab,
  setUser,
  setAuthToken,
  setCurrentAccountStatus,
} from 'client/store/actions'

import LoginForm from './login-form'
import RegisterForm from './register-form'

const AuthPage = () => {
  const { navigateTo } = usePage()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { parseApiErrors, getAccountStatus } = useApiDataMapper()
  const { removeItem } = useLocalStorage()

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
        dispatch(setCurrentAccountStatus(getAccountStatus(data)))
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
      data => {
        dispatch(setUser(data))
        dispatch(setCurrentAccountStatus(getAccountStatus(data)))
        dispatch(
          setFormState(FormName.BrowseQuestionsForm, {
            filter: Filter.NotAnswered,
          })
        )
        navigateTo(PageKey.HomePage)
      },
      err => {
        removeItem(X_AUTH_TOKEN)
        dispatch(setUser(null))
        dispatch(setAuthToken(null))
        dispatch(resetFormState(FormName.BrowseQuestionsForm))
        dispatch(resetFormState(FormName.AuthenticationForm))
        dispatch(setSettingsPageTab(1))
        dispatch(setCurrentAccountStatus(AccountStatus.UNKNOWN))
        navigateTo(PageKey.AuthPage)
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
