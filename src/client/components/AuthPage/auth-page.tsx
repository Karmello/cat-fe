import React from 'react'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { FormName, PageKey } from 'client/utils'
import { navigateTo } from 'client/helpers'
import { SaveUserForm, MySection } from 'client/components'
import { useStoreData } from 'client/hooks'
import dict from 'client/dictionary'

import LoginForm from './login-form'

const onAuthSuccess = () => navigateTo(PageKey.HomePage)

const AuthPage = () => {
  const {
    app: { isMakingRequest },
  } = useStoreData()

  return (
    <Grid columns={2} stackable>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <MySection name={FormName.AuthenticationForm} noTopSpacing>
              <Segment basic>
                <LoginForm
                  onAuthSuccess={onAuthSuccess}
                  isMakingRequest={isMakingRequest}
                />
              </Segment>
            </MySection>
          </Grid.Column>
        </Grid>
      </Grid.Column>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <MySection name={FormName.SaveUserForm} noTopSpacing>
              <Segment basic>
                <Message info content={dict.authPage.register.info} />
                <Divider hidden />
                <SaveUserForm
                  isNew={true}
                  onAuthSuccess={onAuthSuccess}
                  isMakingRequest={isMakingRequest}
                />
              </Segment>
            </MySection>
          </Grid.Column>
        </Grid>
      </Grid.Column>
    </Grid>
  )
}

export default AuthPage
