import React from 'react'
import { Grid, Divider, Header, Icon, Message } from 'semantic-ui-react'

import { AuthenticationForm, SaveUserForm } from 'client/components/index'
import dict from 'client/components/dictionary'

export default ({ onAuthSuccess }) => (
  <Grid columns={2} stackable>
    <Grid.Row verticalAlign="top">
      <Grid.Column floated="left" width="7">
        <Header as="h3">
          <Icon name="user plus" size="mini" color="blue" />
          {dict.register}
        </Header>
        <Message info size="mini" content={dict.minAgeInfo} />
        <Divider />
        <SaveUserForm isNew={true} onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
      <Grid.Column floated="right" width="7">
        <Header as="h3">
          <Icon name="user circle" size="mini" color="blue" />
          {dict.login}
        </Header>
        <Divider />
        <AuthenticationForm onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
    </Grid.Row>
  </Grid>
)
