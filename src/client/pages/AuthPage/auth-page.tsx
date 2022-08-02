import { useEffect, useState } from 'react'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { FormName, AuthenticationFormValues, PageKey } from 'client/utils'
import { SaveUserForm, SectionContainer } from 'client/components'
import { navigateTo } from 'client/helpers'
import { authenticateUserRequest } from 'client/http'
import dict from 'client/dictionary'

import LoginForm from './login-form'

const AuthPage = () => {
  const [loginApiError, setLoginApiError] = useState<string>('')

  useEffect(() => setLoginApiError(''), [])

  const handleLogin = (values: AuthenticationFormValues) =>
    authenticateUserRequest(values)
      .then(() => {
        navigateTo(PageKey.HomePage)
      })
      .catch(err => setLoginApiError(err.response.data))

  return (
    <Grid columns={2} stackable>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <SectionContainer name={FormName.AuthenticationForm} noTopSpacing>
              <Segment basic>
                <LoginForm
                  handleLogin={handleLogin}
                  loginApiError={loginApiError}
                  setLoginApiError={setLoginApiError}
                />
              </Segment>
            </SectionContainer>
          </Grid.Column>
        </Grid>
      </Grid.Column>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <SectionContainer name={FormName.SaveUserForm} noTopSpacing>
              <Segment basic>
                <Message info content={dict.authPage.register.info} />
                <Divider hidden />
                <SaveUserForm isNew={true} />
              </Segment>
            </SectionContainer>
          </Grid.Column>
        </Grid>
      </Grid.Column>
    </Grid>
  )
}

export default AuthPage
