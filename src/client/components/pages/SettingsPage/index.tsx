import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Grid, Button } from 'semantic-ui-react'

import { TStore, APP_ICONS, PageKey } from 'utils/index'
import {
  SaveUserForm,
  UpdatePasswordForm,
  UploadAvatarForm,
  PageSection,
} from 'client/components/index'
import dict from 'dictionary/index'

import styles from 'client/styles.module.css'

const SettingsPage = ({ remoteData }) => {
  //
  const [activeTabNo, setActiveTabNo] = useState<number>(1)
  const dispatch = useDispatch()

  if (!remoteData.user) return null

  return (
    <PageSection name={PageKey.SettingsPage}>
      <Grid columns={2} stackable centered divided>
        <Grid.Column width={5}>
          <Grid centered>
            <Grid.Column width={13}>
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
          </Grid>
        </Grid.Column>
        <Grid.Column width={11}>
          {activeTabNo === 1 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={9}>
                  <SaveUserForm dispatch={dispatch} initialValues={remoteData.user} />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 2 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={15}>
                  <UploadAvatarForm userId={remoteData.user._id} />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 3 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={9}>
                  <UpdatePasswordForm dispatch={dispatch} />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
        </Grid.Column>
      </Grid>
    </PageSection>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    remoteData: store.remoteData,
  })
)(SettingsPage)
