import React from 'react'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { FormName, PageKey } from 'utils/index'
import { navigateTo } from 'client/helpers/index'
import dict from 'dictionary/index'

import {
  AuthenticationForm,
  SaveUserForm,
  MyPageSection,
  MediumContainer,
} from 'client/components/index'

const onAuthSuccess = () => navigateTo(PageKey.HomePage)

export default () => (
  <MediumContainer>
    <Grid columns={2} stackable>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <MyPageSection name={FormName.SaveUserForm} noTopSpacing>
              <Segment basic>
                <Message info content={dict.authPage.register.info} />
                <Divider hidden />
                <SaveUserForm isNew={true} onAuthSuccess={onAuthSuccess} />
              </Segment>
            </MyPageSection>
          </Grid.Column>
        </Grid>
      </Grid.Column>
      <Grid.Column width="8">
        <Grid centered>
          <Grid.Column width={14}>
            <MyPageSection name={FormName.AuthenticationForm} noTopSpacing>
              <Segment basic>
                <AuthenticationForm onAuthSuccess={onAuthSuccess} />
              </Segment>
            </MyPageSection>
          </Grid.Column>
        </Grid>
      </Grid.Column>
    </Grid>
  </MediumContainer>
)
