import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'

import { AccountStatus } from 'atw-shared/utils'
import { APP_ICONS, PageKey } from 'client/utils'
import { SectionContainer, FluidMenu } from 'client/components'
import { useStoreData } from 'client/hooks'
import { getQueryClient } from 'client/setup/render'
import { isAccountConfirmed } from 'client/hooks/useStoreData/useStoreData'

import { setSettingsPageTab } from 'client/store/actions'

import UpdateUserDetailsForm from './update-user-details-form'
import DeactivateAccounForm from './deactivate-account-form'
import ChangePasswordForm from './change-password-form'
import UploadAvatarForm from './UploadAvatarForm/upload-avatar-form'
import Payment from './payment'

const SettingsPage = () => {
  const { t } = useTranslation()
  const queryClient = getQueryClient()

  const {
    page: {
      [PageKey.SettingsPage]: { activeTabNo },
    },
    api: { user },
  } = useStoreData()

  if (!user) return null

  const dispatch = useDispatch()

  const onTabSwitch = (tabNo: number) => {
    return () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        dispatch(setSettingsPageTab(tabNo))
      }
    }
  }

  const accountConfirmed = isAccountConfirmed()

  const menuItems = useMemo(() => {
    return [
      {
        label: t('settingsPage.tabs.personalDetails'),
        icon: APP_ICONS.personalDetails,
        onClick: onTabSwitch(1),
      },
      {
        label: t('settingsPage.tabs.password'),
        icon: APP_ICONS.password,
        onClick: onTabSwitch(2),
      },
      {
        label: t('settingsPage.tabs.profilePicture'),
        icon: APP_ICONS.profilePicture,
        onClick: onTabSwitch(3),
        disabled: !accountConfirmed,
      },
      {
        label: t('settingsPage.tabs.payment'),
        icon: APP_ICONS.payment,
        onClick: onTabSwitch(4),
        disabled: !accountConfirmed,
        hide: user.config.payment?.type === AccountStatus.FREE,
      },
      {
        label: t('settingsPage.tabs.deactivation'),
        icon: APP_ICONS.deactivation,
        onClick: onTabSwitch(5),
      },
    ]
  }, [accountConfirmed, user.config.payment?.type])

  return (
    <SectionContainer name={PageKey.SettingsPage}>
      <FluidMenu menuItems={menuItems} activeItemIndex={activeTabNo - 1}>
        <div style={{ display: activeTabNo === 1 ? 'initial' : 'none' }}>
          <UpdateUserDetailsForm />
        </div>
        <div style={{ display: activeTabNo === 2 ? 'initial' : 'none' }}>
          <ChangePasswordForm />
        </div>
        <div style={{ display: activeTabNo === 3 ? 'initial' : 'none' }}>
          <UploadAvatarForm userId={user._id.toString()} />
        </div>
        <div style={{ display: activeTabNo === 4 ? 'initial' : 'none' }}>
          <Payment />
        </div>
        <div style={{ display: activeTabNo === 5 ? 'initial' : 'none' }}>
          <DeactivateAccounForm />
        </div>
      </FluidMenu>
    </SectionContainer>
  )
}

export default SettingsPage
