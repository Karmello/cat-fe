import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Header, Grid, Divider, Icon, Segment, Button } from 'semantic-ui-react'

import { SaveUserForm, UpdatePasswordForm, UploadAvatarForm } from 'client/components/index'
import { TStore, APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

import styles from 'client/styles.module.css'

const SettingsPage = ({ remoteData }) => {
  //
  const [activeTabNo, setActiveTabNo] = useState<number>(1)
  const dispatch = useDispatch()

  if (!remoteData.user) return null

  return (
    <>
      <Segment tertiary>
        <Header as="h4">
          <div style={{ position: 'relative', top: '2px' }}>
            <Icon name="settings" color="blue" />
            {dict.settingsPage.header}
          </div>
        </Header>
      </Segment>
      <Divider hidden />
      <Grid columns={2} stackable centered>
        <Grid.Column width="4">
          <div className={styles.fluidMenu}>
            <div className={styles.fluidMenuItem}>
              <Button
                basic
                fluid
                color={activeTabNo === 1 ? 'blue' : undefined}
                content={dict.settingsPage.tabs.personalDetails}
                icon={APP_ICONS.personalDetails}
                onClick={() => setActiveTabNo(1)}
              />
            </div>
            <div className={styles.fluidMenuItem}>
              <Button
                basic
                fluid
                color={activeTabNo === 2 ? 'blue' : undefined}
                content={dict.settingsPage.tabs.profilePicture}
                icon={APP_ICONS.profilePicture}
                onClick={() => setActiveTabNo(2)}
              />
            </div>
            <div className={styles.fluidMenuItem}>
              <Button
                basic
                fluid
                color={activeTabNo === 3 ? 'blue' : undefined}
                content={dict.settingsPage.tabs.password}
                icon={APP_ICONS.password}
                onClick={() => setActiveTabNo(3)}
              />
            </div>
          </div>
        </Grid.Column>
        <Grid.Column width="12">
          <Segment>
            {activeTabNo === 1 && (
              <Grid stackable centered padded>
                <Grid.Row verticalAlign="top">
                  <Grid.Column width="12">
                    <SaveUserForm dispatch={dispatch} initialValues={remoteData.user} />
                  </Grid.Column>
                </Grid.Row>
              </Grid>
            )}
            {activeTabNo === 2 && (
              <Grid stackable centered padded>
                <Grid.Row verticalAlign="top">
                  <Grid.Column width="16">
                    <UploadAvatarForm userId={remoteData.user._id} />
                  </Grid.Column>
                </Grid.Row>
              </Grid>
            )}
            {activeTabNo === 3 && (
              <Grid stackable centered padded>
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
