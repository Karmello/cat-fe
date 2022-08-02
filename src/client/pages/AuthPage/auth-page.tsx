import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { FormName } from 'client/utils'
import { SaveUserForm, SectionContainer } from 'client/components'
import dict from 'client/dictionary'

import LoginForm from './login-form'

const AuthPage = () => {
  return (
    <Grid columns={2} stackable>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <SectionContainer name={FormName.AuthenticationForm} noTopSpacing>
              <Segment basic>
                <LoginForm />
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
