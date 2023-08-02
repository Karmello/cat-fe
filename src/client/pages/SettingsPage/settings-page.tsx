import { useMemo, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Divider } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { APP_ICONS, PageKey, State } from 'client/utils'
import { SectionContainer, FluidMenu } from 'client/components'
import { useStoreData } from 'client/hooks'
import { setPageState } from 'client/store/actions'

import AppSettingsForm from './AppSettingsForm/app-settings-form'
import UpdateUserDetailsForm from './UpdateUserDetailsForm/update-user-details-form'
import DeactivateAccounForm from './DeactivateAccountForm/deactivate-account-form'
import ChangePasswordForm from './ChangePasswordForm/change-password-form'
import UploadAvatarForm from './UploadAvatarForm/upload-avatar-form'
import Payment from './Payment/payment'

import styles from './settings-page.module.scss'

const SettingsPage = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { isAccountConfirmed } = useStoreData()

  const user = useSelector((state: State) => state.api.user)
  const { accountStatus } = useSelector((state: State) => state.app)
  const { tabNo } = useSelector((state: State) => state.page.SETTINGS_PAGE)

  const dispatch = useDispatch()

  const onTabSwitch = useCallback(
    (tabNo: number) => {
      return () => {
        if (!queryClient.isFetching() && !queryClient.isMutating()) {
          dispatch(setPageState(PageKey.SettingsPage, { tabNo }))
        }
      }
    },
    [dispatch, queryClient]
  )

  const accountConfirmed = isAccountConfirmed(accountStatus)

  const menuItems = useMemo(() => {
    if (!user) return []
    return [
      {
        label: t('settingsPage.tabs.appSettings'),
        icon: APP_ICONS.settings,
        onClick: onTabSwitch(1),
      },
      {
        label: t('settingsPage.tabs.personalDetails'),
        icon: APP_ICONS.personalDetails,
        onClick: onTabSwitch(2),
      },
      {
        label: t('settingsPage.tabs.password'),
        icon: APP_ICONS.password,
        onClick: onTabSwitch(3),
      },
      {
        label: t('settingsPage.tabs.profilePicture'),
        icon: APP_ICONS.profilePicture,
        onClick: onTabSwitch(4),
        disabled: !accountConfirmed,
      },
      {
        label: t('settingsPage.tabs.payment'),
        icon: APP_ICONS.payment,
        onClick: onTabSwitch(5),
        disabled: !accountConfirmed,
        hide: user.config.payment?.type === AccountStatus.FREE,
      },
      {
        label: t('settingsPage.tabs.deactivation'),
        icon: APP_ICONS.deactivation,
        onClick: onTabSwitch(6),
      },
    ]
  }, [accountConfirmed, user, onTabSwitch, t])

  if (!user) return null

  return (
    <SectionContainer name={PageKey.SettingsPage}>
      <div className={styles.sectionContainerInner}>
        <FluidMenu menuItems={menuItems} activeItemIndex={tabNo - 1}>
          <div style={{ display: tabNo === 1 ? 'initial' : 'none' }}>
            <Divider hidden />
            <AppSettingsForm />
          </div>
          <div style={{ display: tabNo === 2 ? 'initial' : 'none' }}>
            <Divider hidden />
            <UpdateUserDetailsForm />
          </div>
          <div style={{ display: tabNo === 3 ? 'initial' : 'none' }}>
            <Divider hidden />
            <ChangePasswordForm />
          </div>
          <div style={{ display: tabNo === 4 ? 'initial' : 'none' }}>
            <Divider hidden />
            <UploadAvatarForm userId={user._id.toString()} />
          </div>
          <div style={{ display: tabNo === 5 ? 'initial' : 'none' }}>
            <Divider hidden />
            <Payment />
          </div>
          <div style={{ display: tabNo === 6 ? 'initial' : 'none' }}>
            <Divider hidden />
            <DeactivateAccounForm />
          </div>
        </FluidMenu>
      </div>
    </SectionContainer>
  )
}

export default SettingsPage
