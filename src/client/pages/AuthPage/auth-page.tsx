import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { X_AUTH_TOKEN, AccountStatus, Filter } from 'atw-shared/utils'
import { SectionContainer } from 'client/components'

import {
  FormName,
  AuthenticationFormValues,
  RegisterFormValues,
  PageKey,
} from 'client/utils'

import {
  usePage,
  useAuthenticateUser,
  useRegisterUser,
  useApiDataMapper,
  useLocalStorage,
} from 'client/hooks'

import {
  storeFormState,
  resetQuestionsData,
  resetFormState,
  switchSettingsPageTab,
  storeUser,
  storeAuthToken,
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
    dispatch(storeFormState(FormName.RegistrationForm, values))
    return register().then(
      data => {
        dispatch(storeUser(data))
        dispatch(setCurrentAccountStatus(getAccountStatus(data)))
        dispatch(
          storeFormState(FormName.BrowseQuestionsForm, {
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
    dispatch(storeFormState(FormName.AuthenticationForm, values))
    return authenticate().then(
      data => {
        dispatch(storeUser(data))
        dispatch(setCurrentAccountStatus(getAccountStatus(data)))
        dispatch(
          storeFormState(FormName.BrowseQuestionsForm, {
            filter: Filter.NotAnswered,
          })
        )
        navigateTo(PageKey.HomePage)
      },
      err => {
        removeItem(X_AUTH_TOKEN)
        dispatch(storeUser(null))
        dispatch(storeAuthToken(null))
        dispatch(resetQuestionsData())
        dispatch(resetFormState(FormName.BrowseQuestionsForm))
        dispatch(resetFormState(FormName.AuthenticationForm))
        dispatch(switchSettingsPageTab(1))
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
