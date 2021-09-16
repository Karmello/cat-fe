import React from 'react'
import { connect } from 'react-redux'
import { Grid, Divider, Message, Segment } from 'semantic-ui-react'

import { FormName, PageKey, TStore } from 'utils/index'
import { navigateTo } from 'client/helpers/index'
import { AuthenticationForm, SaveUserForm, MySection } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  isMakingRequest: boolean
}

const onAuthSuccess = () => navigateTo(PageKey.HomePage)

const AuthPage = ({ isMakingRequest }: TProps) => (
  <Grid columns={2} stackable>
    <Grid.Column width="8">
      <Grid centered>
        <Grid.Column width={14}>
          <MySection name={FormName.AuthenticationForm} noTopSpacing>
            <Segment basic>
              <AuthenticationForm onAuthSuccess={onAuthSuccess} isMakingRequest={isMakingRequest} />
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

export default connect((store: TStore) => ({
  isMakingRequest: store.app.isMakingRequest,
}))(AuthPage)
