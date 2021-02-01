import React from 'react'
import { Grid, Divider, Message } from 'semantic-ui-react'

import { FormName } from 'utils/index'
import { AuthenticationForm, SaveUserForm, SectionHeader } from 'client/components/index'
import dict from 'dictionary/index'

export default ({ onAuthSuccess }) => (
  <Grid columns={2} stackable>
    <Grid.Row verticalAlign="top">
      <Grid.Column width="8">
        <SectionHeader componentName={FormName.SaveUserForm} />
        <Message info content={dict.authPage.register.info} />
        <Divider hidden />
        <SaveUserForm isNew={true} onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
      <Grid.Column width="8">
        <SectionHeader componentName={FormName.AuthenticationForm} />
        <AuthenticationForm onAuthSuccess={onAuthSuccess} />
      </Grid.Column>
    </Grid.Row>
  </Grid>
)
