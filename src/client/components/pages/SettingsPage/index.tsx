import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Tab, Header, Grid, Divider, Icon, Segment } from 'semantic-ui-react'

import { SaveUserForm, UpdatePasswordForm, UploadAvatarForm } from 'client/components/index'
import { TStore } from 'utils/index'
import dict from 'dictionary/index'

const SettingsPage = ({ remoteData }) => {
  //
  const dispatch = useDispatch()

  if (!remoteData.user) return null

  return (
    <>
      <Segment tertiary textAlign="center">
        <Header as="h3">
          <div style={{ position: 'relative', top: '2px' }}>
            <Icon name="settings" color="blue" />
            {dict.settingsPage.header}
          </div>
        </Header>
      </Segment>
      <Tab
        renderActiveOnly={false}
        menu={{ vertical: false }}
        panes={[
          {
            menuItem: dict.settingsPage.tabs.personalDetails,
            pane: (
              <Tab.Pane key={dict.settingsPage.tabs.personalDetails} attached={false}>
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
            menuItem: dict.settingsPage.tabs.password,
            pane: (
              <Tab.Pane key={dict.settingsPage.tabs.password} attached={false}>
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
            menuItem: dict.settingsPage.tabs.profilePicture,
            pane: (
              <Tab.Pane key={dict.settingsPage.tabs.profilePicture} attached={false}>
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
        ]}
      />
    </>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    remoteData: store.remoteData,
  })
)(SettingsPage)
