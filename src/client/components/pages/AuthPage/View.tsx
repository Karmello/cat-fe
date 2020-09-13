import React from 'react'
import { Grid, Divider, Header, Icon, Message } from 'semantic-ui-react'

import { AuthenticationForm, SaveUserForm } from 'client/components/index'
import dict from 'client/components/dictionary'

export default ({ onAuthSuccess }) => (
  <Grid columns={2} stackable>
    <Grid.Row verticalAlign="top">
      <Grid.Column floated="left" width="7">
        <Header as="h3" icon={<Icon name="user plus" color="blue" />} content={dict.register} />
        <Message info size="tiny" content={dict.minAgeInfo} />
        <Divider />
        <SaveUserForm isNew={true} onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
      <Grid.Column floated="right" width="7">
        <Header as="h3" icon={<Icon name="user circle" color="blue" />} content={dict.login} />
        <Divider />
        <AuthenticationForm onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
    </Grid.Row>
  </Grid>
)
