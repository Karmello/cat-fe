import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Grid, Button, Image, Divider } from 'semantic-ui-react'

import { IUser, AccountStatus, SocketEvent } from 'atw-shared/utils'
import { APP_ICONS, PageKey, STRIPE_HOME_PAGE } from 'client/utils'
import { getSocket } from 'client/setup/socket'
import { SectionContainer } from 'client/components'
import { useStoreData, useUrlManager } from 'client/hooks'
import { getQueryClient } from 'client/setup/render'

import { setSettingsPageTab, setUser, setAccountStatus } from 'client/store/actions'

import UpdateUserDetailsForm from './update-user-details-form'
import DeactivateAccounForm from './deactivate-account-form'
import ChangePasswordForm from './change-password-form'
import UploadAvatarForm from './UploadAvatarForm/upload-avatar-form'

import styles from 'client/styles.module.css'

const SettingsPage = () => {
  const { t } = useTranslation()
  const { getAssetUrl } = useUrlManager()
  const queryClient = getQueryClient()

  const {
    app: { accountStatus },
    environment: { FULL_ACCOUNT_PAYMENT_LINK },
    page: {
      [PageKey.SettingsPage]: { activeTabNo },
    },
    api: { user },
  } = useStoreData()

  if (!user) return null

  const dispatch = useDispatch()
  const socket = getSocket()

  socket.on(SocketEvent.FullAccountUpdate, (data: IUser) => {
    dispatch(setUser(data))
    if (data.config.payment) dispatch(setAccountStatus(AccountStatus.PAID))
  })

  const onTabSwitch = (tabNo: number) => {
    return () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        dispatch(setSettingsPageTab(tabNo))
      }
    }
  }

  const onMakePaymentBtnClick = () => {
    window.open(FULL_ACCOUNT_PAYMENT_LINK, '_blank')
  }

  const onTransactionDetailsBtnClick = () => {
    window.open(user.config.payment.data.object.receipt_url, '_blank')
  }

  return (
    <SectionContainer name={PageKey.SettingsPage}>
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
                    content={t('settingsPage.tabs.personalDetails')}
                    icon={APP_ICONS.personalDetails}
                    onClick={onTabSwitch(1)}
                  />
                </div>
                <div className={styles.fluidMenuItem}>
                  <Button
                    basic
                    fluid
                    color={activeTabNo === 2 ? 'blue' : undefined}
                    content={t('settingsPage.tabs.password')}
                    icon={APP_ICONS.password}
                    onClick={onTabSwitch(2)}
                  />
                </div>
                <div className={styles.fluidMenuItem}>
                  <Button
                    disabled={
                      ![AccountStatus.CONFIRMED, AccountStatus.PAID].includes(
                        accountStatus
                      )
                    }
                    basic
                    fluid
                    color={activeTabNo === 3 ? 'blue' : undefined}
                    content={t('settingsPage.tabs.profilePicture')}
                    icon={APP_ICONS.profilePicture}
                    onClick={onTabSwitch(3)}
                  />
                </div>
                <div className={styles.fluidMenuItem}>
                  <Button
                    disabled={
                      ![AccountStatus.CONFIRMED, AccountStatus.PAID].includes(
                        accountStatus
                      )
                    }
                    basic
                    fluid
                    color={activeTabNo === 4 ? 'blue' : undefined}
                    content={t('settingsPage.tabs.payment')}
                    icon={APP_ICONS.payment}
                    onClick={onTabSwitch(4)}
                  />
                </div>
                <div className={styles.fluidMenuItem}>
                  <Button
                    basic
                    fluid
                    color={activeTabNo === 5 ? 'blue' : undefined}
                    content={t('settingsPage.tabs.deactivation')}
                    icon={APP_ICONS.deactivation}
                    onClick={onTabSwitch(5)}
                  />
                </div>
              </div>
            </Grid.Column>
          </Grid>
        </Grid.Column>
        <Grid.Column width={11}>
          <div style={{ display: activeTabNo === 1 ? 'initial' : 'none' }}>
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={9}>
                  <UpdateUserDetailsForm />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          </div>
          <div style={{ display: activeTabNo === 2 ? 'initial' : 'none' }}>
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={9}>
                  <ChangePasswordForm />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          </div>
          <div style={{ display: activeTabNo === 3 ? 'initial' : 'none' }}>
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={15}>
                  <UploadAvatarForm userId={user._id.toString()} />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          </div>
          <div style={{ display: activeTabNo === 4 ? 'initial' : 'none' }}>
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={10}>
                  <div style={{ margin: '0 auto', width: '350px' }}>
                    <a rel="noreferrer" href={STRIPE_HOME_PAGE} target="_blank">
                      <Image
                        src={getAssetUrl('stripe-logo.png')}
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
                          user.config.payment
                            ? t('settingsPage.payment.buttons.seeTransactionDetails')
                            : t('settingsPage.payment.buttons.makePayment')
                        }
                        onClick={
                          user.config.payment
                            ? onTransactionDetailsBtnClick
                            : onMakePaymentBtnClick
                        }
                      />
                    </div>
                  </div>
                </Grid.Column>
              </Grid.Row>
            </Grid>
          </div>
          <div style={{ display: activeTabNo === 5 ? 'initial' : 'none' }}>
            <Grid stackable centered>
              <Grid.Row verticalAlign="top">
                <Grid.Column width={13}>
                  <DeactivateAccounForm />
                </Grid.Column>
              </Grid.Row>
            </Grid>
          </div>
        </Grid.Column>
      </Grid>
    </SectionContainer>
  )
}

export default SettingsPage
