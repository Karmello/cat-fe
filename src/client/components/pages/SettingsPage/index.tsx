import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Tab, Header, Grid, Divider, Icon, Segment } from 'semantic-ui-react'

import { SaveUserForm, UpdatePasswordForm, UploadAvatarForm } from 'client/components/index'
import { TStore } from 'utils/index'
import dict from 'client/components/dictionary'

const SettingsPage = ({ remoteData }) => {
  //
  const dispatch = useDispatch()

  return (
    <>
      <Header
        as="h3"
        attached="top"
        icon={<Icon name="settings" color="blue" />}
        content={dict.settings}
      />
      <Tab
        renderActiveOnly={false}
        menu={{ attached: true, pointing: true }}
        panes={[
          {
            menuItem: dict.personalDetails,
            pane: (
              <Tab.Pane key={dict.personalDetails} attached="bottom">
                <Grid stackable centered>
                  <Grid.Row verticalAlign="top">
                    <Grid.Column width="7">
                      <Divider hidden />
                      <SaveUserForm dispatch={dispatch} initialValues={remoteData.user} />
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </Tab.Pane>
            ),
          },
          {
            menuItem: dict.password,
            pane: (
              <Tab.Pane key={dict.password} attached="bottom">
                <Grid stackable centered>
                  <Grid.Row verticalAlign="top">
                    <Grid.Column width="7">
                      <Divider hidden />
                      <UpdatePasswordForm dispatch={dispatch} />
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </Tab.Pane>
            ),
          },
          {
            menuItem: dict.profilePicture,
            pane: (
              <Tab.Pane key={dict.profilePicture} attached="bottom">
                <Grid stackable centered>
                  <Grid.Row verticalAlign="top">
                    <Grid.Column width="16">
                      <Divider hidden />
                      <UploadAvatarForm userId={remoteData.user._id} />
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </Tab.Pane>
            ),
          },
          {
            menuItem: dict.payment,
            pane: (
              <Tab.Pane key={dict.payment} attached="bottom">
                to be done
              </Tab.Pane>
            ),
          },
        ]}
      />
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(SettingsPage)
