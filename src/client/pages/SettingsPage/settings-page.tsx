import { useMemo, useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { Section, HorizontalContainer, Button, Divider } from '@karmello/ui-bb'
import { AccountStatus } from 'cat-shared/utils'
import { getAccountStatus, isAccountConfirmed } from 'client/services'
import { useAppContext, usePageStateContext } from 'client/hooks'

import { AppSettingsForm } from './AppSettingsForm'
import { UpdateUserDetailsForm } from './UpdateUserDetailsForm'
import UpdatePasswordForm from './UpdatePasswordForm/update-password-form'
import UploadAvatarForm from './UploadAvatarForm/upload-avatar-form'
import Payment from './Payment/payment'
import DeactivateAccounForm from './DeactivateAccountForm/deactivate-account-form'

const SettingsPage = () => {
  const { t } = useTranslation('cat')
  const queryClient = useQueryClient()

  const { authUser } = useAppContext()

  const {
    settingsPageState: { tabNo },
    setSettingsPageState,
  } = usePageStateContext()

  const accountStatus = getAccountStatus(authUser)

  const onTabSwitch = useCallback(
    (tabNo: number) => {
      return () => {
        if (!queryClient.isFetching() && !queryClient.isMutating()) {
          setSettingsPageState({ tabNo })
          return true
        }
        return false
      }
    },
    [queryClient, setSettingsPageState]
  )

  const accountConfirmed = isAccountConfirmed(accountStatus)

  const menuItems = useMemo(() => {
    if (!authUser) return []
    return [
      {
        key: 1,
        label: t('settingsPage.tabs.appSettings'),
        onClick: onTabSwitch(1),
      },
      {
        key: 2,
        label: t('settingsPage.tabs.personalDetails'),
        onClick: onTabSwitch(2),
      },
      {
        key: 3,
        label: t('settingsPage.tabs.password'),
        onClick: onTabSwitch(3),
      },
      {
        key: 4,
        label: t('settingsPage.tabs.profilePicture'),
        onClick: onTabSwitch(4),
        disabled: !accountConfirmed,
      },
      {
        key: 5,
        label: t('settingsPage.tabs.payment'),
        onClick: onTabSwitch(5),
        disabled:
          !accountConfirmed || authUser.config.payment?.type === AccountStatus.FREE,
        hide: true,
      },
      {
        key: 6,
        label: t('settingsPage.tabs.deactivation'),
        onClick: onTabSwitch(6),
      },
    ]
  }, [accountConfirmed, authUser, onTabSwitch, t])

  if (!authUser) return null

  return (
    <Section
      title={t('settingsPage.header')}
      iconName="SETTING"
      scrollIntoView
      style={{ maxWidth: '700px', margin: '0 auto' }}
    >
      <HorizontalContainer>
        {menuItems
          .filter(item => !item.hide)
          .map(item => {
            return (
              <Button
                key={item.key}
                selected={item.key === tabNo}
                disabled={item.disabled}
                onClick={item.onClick}
              >
                {item.label}
              </Button>
            )
          })}
      </HorizontalContainer>
      <Divider hidden />
      {tabNo === 1 ? <AppSettingsForm /> : null}
      {tabNo === 2 ? <UpdateUserDetailsForm /> : null}
      {tabNo === 3 ? <UpdatePasswordForm /> : null}
      {tabNo === 4 ? <UploadAvatarForm userId={authUser._id.toString()} /> : null}
      {tabNo === 5 ? <Payment /> : null}
      {tabNo === 6 ? <DeactivateAccounForm /> : null}
    </Section>
  )
}

export default SettingsPage
