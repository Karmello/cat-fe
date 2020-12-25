import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Header, Grid, Divider, Icon, Segment, Button } from 'semantic-ui-react'

import { SaveUserForm, UpdatePasswordForm, UploadAvatarForm } from 'client/components/index'
import { TStore, APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

const SettingsPage = ({ remoteData }) => {
  //
  const [activeTabNo, setActiveTabNo] = useState<number>(1)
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
      <Divider hidden />
      <Grid columns={2} stackable centered>
        <Grid.Column width="5">
          <Button.Group vertical basic>
            <Button
              basic
              color={activeTabNo === 1 ? 'blue' : undefined}
              content={dict.settingsPage.tabs.personalDetails}
              icon={APP_ICONS.personalDetails}
              onClick={() => setActiveTabNo(1)}
              style={{ textAlign: 'left' }}
            />
            <Button
              basic
              color={activeTabNo === 2 ? 'blue' : undefined}
              content={dict.settingsPage.tabs.profilePicture}
              icon={APP_ICONS.profilePicture}
              onClick={() => setActiveTabNo(2)}
              style={{ textAlign: 'left' }}
            />
            <Button
              basic
              color={activeTabNo === 3 ? 'blue' : undefined}
              content={dict.settingsPage.tabs.password}
              icon={APP_ICONS.password}
              onClick={() => setActiveTabNo(3)}
              style={{ textAlign: 'left' }}
            />
          </Button.Group>
        </Grid.Column>
        <Grid.Column width="10">
          <Segment>
            {activeTabNo === 1 && (
              <Grid stackable centered>
                <Grid.Row verticalAlign="top">
                  <Grid.Column width="12">
                    <SaveUserForm dispatch={dispatch} initialValues={remoteData.user} />
                  </Grid.Column>
                </Grid.Row>
              </Grid>
            )}
            {activeTabNo === 2 && (
              <Grid stackable centered>
                <Grid.Row verticalAlign="top">
                  <Grid.Column width="16">
                    <UploadAvatarForm userId={remoteData.user._id} />
                  </Grid.Column>
                </Grid.Row>
              </Grid>
            )}
            {activeTabNo === 3 && (
              <Grid stackable centered>
                <Grid.Row verticalAlign="top">
                  <Grid.Column width="12">
                    <UpdatePasswordForm dispatch={dispatch} />
                  </Grid.Column>
                </Grid.Row>
              </Grid>
            )}
          </Segment>
        </Grid.Column>
      </Grid>
    </>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    remoteData: store.remoteData,
  })
)(SettingsPage)
