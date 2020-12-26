import React from 'react'
import { Grid, Divider, Header, Icon, Message, Segment } from 'semantic-ui-react'

import { AuthenticationForm, SaveUserForm } from 'client/components/index'
import dict from 'dictionary/index'

export default ({ onAuthSuccess }) => (
  <Grid columns={2} stackable>
    <Grid.Row verticalAlign="top">
      <Grid.Column floated="left" width="7">
        <Segment tertiary>
          <Header as="h3">
            <div style={{ position: 'relative', top: '2px' }}>
              <Icon name="user plus" color="blue" />
              {dict.authPage.register.header}
            </div>
          </Header>
        </Segment>
        <Divider hidden />
        <Message info content={dict.authPage.register.info} />
        <Divider hidden />
        <SaveUserForm isNew={true} onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
      <Grid.Column floated="right" width="7">
        <Segment tertiary>
          <Header as="h3">
            <div style={{ position: 'relative', top: '2px' }}>
              <Icon name="user circle" color="blue" />
              {dict.authPage.login.header}
            </div>
          </Header>
        </Segment>
        <Divider hidden />
        <AuthenticationForm onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
    </Grid.Row>
  </Grid>
)
