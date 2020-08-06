import React from 'react'
import { Segment, Grid, Divider, Header } from 'semantic-ui-react'

import { AuthenticationForm, SaveUserForm } from 'client/components/index'
import dict from 'client/components/dictionary'

export default ({
  authFormAsyncErrMsg,
  onLoginButtonClick,
  onRegisterButtonClick,
  handleClearAuthErrMsg,
}) => (
  <Segment placeholder>
    <Grid columns={2} stackable>
      <Divider vertical>{dict.or}</Divider>
      <Grid.Row verticalAlign="top">
        <Grid.Column>
          <Header as="h3" textAlign="center">
            {dict.login}
          </Header>
          <Divider />
          <AuthenticationForm
            onLoginButtonClick={onLoginButtonClick}
            authFormAsyncErrMsg={authFormAsyncErrMsg}
          />
        </Grid.Column>
        <Grid.Column>
          <Header as="h3" textAlign="center">
            {dict.register}
          </Header>
          <Divider />
          <SaveUserForm
            isNew={true}
            onRegisterButtonClick={onRegisterButtonClick}
            authFormAsyncErrMsg={authFormAsyncErrMsg}
          />
        </Grid.Column>
      </Grid.Row>
    </Grid>
  </Segment>
)
