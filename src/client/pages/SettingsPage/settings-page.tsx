import { useMemo, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { AccountStatus } from 'atw-shared/utils'
import { APP_ICONS, PageKey, State } from 'client/utils'
import { SectionContainer, FluidMenu } from 'client/components'
import { useStoreData } from 'client/hooks'
import { setPageState } from 'client/store/actions'

import UpdateUserDetailsForm from './update-user-details-form'
import DeactivateAccounForm from './deactivate-account-form'
import ChangePasswordForm from './change-password-form'
import UploadAvatarForm from './UploadAvatarForm/upload-avatar-form'
import Payment from './payment'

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
  }, [accountConfirmed, user.config.payment?.type, onTabSwitch, t])

  if (!user) return null

  return (
    <SectionContainer name={PageKey.SettingsPage}>
      <FluidMenu menuItems={menuItems} activeItemIndex={tabNo - 1}>
        <div style={{ display: tabNo === 1 ? 'initial' : 'none' }}>
          <UpdateUserDetailsForm />
        </div>
        <div style={{ display: tabNo === 2 ? 'initial' : 'none' }}>
          <ChangePasswordForm />
        </div>
        <div style={{ display: tabNo === 3 ? 'initial' : 'none' }}>
          <UploadAvatarForm userId={user._id.toString()} />
        </div>
        <div style={{ display: tabNo === 4 ? 'initial' : 'none' }}>
          <Payment />
        </div>
        <div style={{ display: tabNo === 5 ? 'initial' : 'none' }}>
          <DeactivateAccounForm />
        </div>
      </FluidMenu>
    </SectionContainer>
  )
}

export default SettingsPage
