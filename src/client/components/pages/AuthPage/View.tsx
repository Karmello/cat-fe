import React from 'react'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { FormName } from 'utils/index'
import { AuthenticationForm, SaveUserForm, PageSection } from 'client/components/index'
import dict from 'dictionary/index'

export default ({ onAuthSuccess }) => (
  <Grid columns={2} stackable>
    <Grid.Column width="8">
      <Grid centered>
        <Grid.Column width={14}>
          <PageSection name={FormName.SaveUserForm} noTopSpacing>
            <Segment basic>
              <Message info content={dict.authPage.register.info} />
              <Divider hidden />
              <SaveUserForm isNew={true} onAuthSuccess={onAuthSuccess} />
            </Segment>
          </PageSection>
        </Grid.Column>
      </Grid>
    </Grid.Column>
    <Grid.Column width="8">
      <Grid centered>
        <Grid.Column width={14}>
          <PageSection name={FormName.AuthenticationForm} noTopSpacing>
            <Segment basic>
              <AuthenticationForm onAuthSuccess={onAuthSuccess} />
            </Segment>
          </PageSection>
        </Grid.Column>
      </Grid>
    </Grid.Column>
  </Grid>
)
