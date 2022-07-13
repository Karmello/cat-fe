import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Grid, Button, Image, Divider } from 'semantic-ui-react'

import { IUser, AccountStatus, SocketEvent } from 'shared/utils/index'
import { TStore, APP_ICONS, PageKey, STRIPE_HOME_PAGE } from 'utils/index'
import { switchSettingsPageTab, storeUser, setCurrentAccountStatus } from 'client/store/actions/index'
import { getSocket } from 'client/socket'
import dict from 'dictionary/index'

import { SaveUserForm, MySection } from 'client/components/index'

import DeactivationForm from './DeactivationForm'
import UpdatePasswordForm from './UpdatePasswordForm'
import UploadAvatarForm from './UploadAvatarForm'

import stripeLogo from 'src/assets/stripe-logo.png'
import styles from 'client/styles.module.css'

type TProps = {
  currentAccountStatus: AccountStatus
  user: IUser
  activeTabNo: number
  fullAccountPaymentLink: string
}

const SettingsPage = ({ currentAccountStatus, user, activeTabNo, fullAccountPaymentLink }: TProps) => {
  //
  if (!user) return null

  const dispatch = useDispatch()
  const socket = getSocket()

  socket.on(SocketEvent.FullAccountUpdate, (data: IUser) => {
    dispatch(storeUser(data))
    if (data.config.payment) dispatch(setCurrentAccountStatus(AccountStatus.PAID))
  })

  const onTabSwitch = (tabNo: number) => () => dispatch(switchSettingsPageTab(tabNo))
  const onMakePaymentBtnClick = () => window.open(fullAccountPaymentLink, '_blank')
  const onTransactionDetailsBtnClick = () => window.open(user.config.payment.data.object.receipt_url, '_blank')

  return (
    <MySection name={PageKey.SettingsPage}>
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
                    onClick={onTabSwitch(1)}
                  />
                </div>
                <div className={styles.fluidMenuItem}>
                  <Button
                    basic
                    fluid
                    color={activeTabNo === 2 ? 'blue' : undefined}
                    content={dict.settingsPage.tabs.password}
                    icon={APP_ICONS.password}
                    onClick={onTabSwitch(2)}
                  />
                </div>
                {[AccountStatus.CONFIRMED, AccountStatus.PAID].includes(currentAccountStatus) && (
                  <div className={styles.fluidMenuItem}>
                    <Button
                      basic
                      fluid
                      color={activeTabNo === 3 ? 'blue' : undefined}
                      content={dict.settingsPage.tabs.profilePicture}
                      icon={APP_ICONS.profilePicture}
                      onClick={onTabSwitch(3)}
                    />
                  </div>
                )}
                {[AccountStatus.CONFIRMED, AccountStatus.PAID].includes(currentAccountStatus) && (
                  <div className={styles.fluidMenuItem}>
                    <Button
                      basic
                      fluid
                      color={activeTabNo === 4 ? 'blue' : undefined}
                      content={dict.settingsPage.tabs.payment}
                      icon={APP_ICONS.payment}
                      onClick={onTabSwitch(4)}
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
                    onClick={onTabSwitch(5)}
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
                <Grid.Column width={9}>
                  <UpdatePasswordForm />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 3 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={15}>
                  <UploadAvatarForm userId={user._id.toString()} />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          )}
          {activeTabNo === 4 && (
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={10}>
                  <div style={{ margin: '0 auto', width: '350px' }}>
                    <a rel="noreferrer" href={STRIPE_HOME_PAGE} target="_blank">
                      <Image
                        src={stripeLogo}
                        style={{
                          border: '1px solid grey',
                          width: '350px',
                          height: '85px',
                          margin: '0 auto',
                        }}
                      />
                    </a>
                    <Divider hidden />
                    <Divider hidden />
                    <Divider hidden />
                    <Divider section />
                    <div style={{ textAlign: 'center' }}>
                      <Button
                        icon={user.config.payment ? 'check' : 'payment'}
                        color={user.config.payment ? 'vk' : 'blue'}
                        content={
                          dict.settingsPage.payment.buttons[
                            user.config.payment ? 'seeTransactionDetails' : 'makePayment'
                          ]
                        }
                        onClick={user.config.payment ? onTransactionDetailsBtnClick : onMakePaymentBtnClick}
                      />
                    </div>
                  </div>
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
    </MySection>
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  user: store.remoteData.user,
  activeTabNo: store.page[PageKey.SettingsPage].activeTabNo,
  fullAccountPaymentLink: store.environment.FULL_ACCOUNT_PAYMENT_LINK,
}))(SettingsPage)
