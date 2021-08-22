import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Grid, Button, Image } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { TStore, APP_ICONS, PageKey, PAYMENT_AMOUNT, AccountStatus } from 'utils/index'
import { updatePaymentRequest } from 'client/http/index'
import dict from 'dictionary/index'

import {
  SaveUserForm,
  UpdatePasswordForm,
  UploadAvatarForm,
  DeactivationForm,
  MyPageSection,
  PaymentForm,
} from 'client/components/index'

import paypalImage from 'src/assets/paypal.png'
import styles from 'client/styles.module.css'

type TProps = {
  currentAccountStatus: AccountStatus
  user: IUser
}

const SettingsPage = ({ currentAccountStatus, user }: TProps) => {
  //
  const [activeTabNo, setActiveTabNo] = useState<number>(1)

  if (!user) return null

  const onPaymentSuccess = details => updatePaymentRequest(details)

  return (
    <MyPageSection name={PageKey.SettingsPage}>
      <Grid columns={2} stackable centered divided>
        <Grid.Column width={5}>
          <Grid centered>
            <Grid.Column width={14}>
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
                {[AccountStatus.CONFIRMED, AccountStatus.PAID].includes(currentAccountStatus) && (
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
                )}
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
                {[AccountStatus.CONFIRMED, AccountStatus.PAID].includes(currentAccountStatus) && (
                  <div className={styles.fluidMenuItem}>
                    <Button
                      basic
                      fluid
                      color={activeTabNo === 4 ? 'blue' : undefined}
                      content={dict.settingsPage.tabs.payment}
                      icon={APP_ICONS.payment}
                      onClick={() => setActiveTabNo(4)}
                    />
                  </div>
                )}
                <div className={styles.fluidMenuItem}>
                  <Button
                    basic
                    fluid
                    color={activeTabNo === 5 ? 'blue' : undefined}
                    content={dict.settingsPage.tabs.deactivation}
                    icon={APP_ICONS.deactivation}
                    onClick={() => setActiveTabNo(5)}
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
                  <SaveUserForm initialValues={user} />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 2 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={15}>
                  <UploadAvatarForm userId={user._id} />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 3 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={9}>
                  <UpdatePasswordForm />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 4 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={13}>
                  <div style={{ marginBottom: '25px', minHeight: '85px' }}>
                    <Image
                      src={paypalImage}
                      size="medium"
                      style={{ margin: '0 auto', maxWidth: '175px' }}
                    />
                  </div>
                  <PaymentForm
                    defaultAmount={PAYMENT_AMOUNT}
                    defaultPaymentData={user.config.payment}
                    showCloseButton={false}
                    onSuccess={onPaymentSuccess}
                  />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 5 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={13}>
                  <DeactivationForm />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
        </Grid.Column>
      </Grid>
    </MyPageSection>
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  user: store.remoteData.user,
}))(SettingsPage)
