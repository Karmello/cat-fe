import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import {
  AppContextMenu,
  AppDivider,
  AppSegment,
  AppFlexContainer,
  AppFlexItem,
  AppButton,
  AppLoader,
} from 'client/ui-building-blocks'

import {
  removeBlob,
  getUserAvatarUrl,
  displaySnackBar,
  isAccountFull,
  getAccountStatus,
} from 'client/services'

import { Filter } from 'cat-shared/utils'
import { UserAvatar } from 'client/components'
import { useGetUser } from 'client/api'
import { usePage, useAppContext, useEnvContext } from 'client/hooks'

import Badge from './Badge/badge'
import Stats from './Stats/stats'
import ActivityList from './ActivityList/activity-list'

const ProfilePage = () => {
  const { t } = useTranslation()
  const { pathname, search } = useLocation()
  const { navigateTo } = usePage()
  const { awsBucketUrl } = useEnvContext()

  const { setSettingsPageState, authUser, setBrowseQuestionsPageState } = useAppContext()

  const {
    data: profilePageData,
    refetch,
    isSuccess,
    isError,
    isLoading,
    isFetching,
  } = useGetUser()

  useEffect(() => {
    if (pathname === '/profile') {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        removeBlob(getUserAvatarUrl(awsBucketUrl, _id.toString()))
      }
      refetch().then(res => {
        if (res.isError && res.error?.msg) {
          displaySnackBar(res.error.msg)
          setTimeout(() => {
            navigateTo({ path: '/home' })
          })
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  if (!authUser) return null

  const contextMenuItems = []

  if (authUser.config.confirmed) {
    contextMenuItems.push({
      label: t('profilePage.contextMenu.changeAvatar'),
      onClick: () => {
        setSettingsPageState({ tabNo: 4 })
        navigateTo({ path: '/settings' })
      },
    })
  }

  contextMenuItems.push({
    label: t('profilePage.contextMenu.updatePersonalDetails'),
    onClick: () => {
      setSettingsPageState({ tabNo: 2 })
      navigateTo({ path: '/settings' })
    },
  })

  const onUserQuestionsClick = () => {
    setBrowseQuestionsPageState(() => ({
      filter: Filter.Created,
      category: 'any',
      search: '',
      pageNo: 1,
    }))
    navigateTo({ path: '/browse' })
  }

  const isProfileUserAuthUser =
    authUser._id.toString() === profilePageData?.data.user._id.toString()

  const accountStatus = getAccountStatus(authUser)

  const displayGoToQuestionsButton = isProfileUserAuthUser && isAccountFull(accountStatus)

  return (
    <AppSegment
      headerProps={{
        text: t('profilePage.header'),
        iconProps: {
          name: 'USER',
        },
        rightSlot: isProfileUserAuthUser ? (
          <AppContextMenu items={contextMenuItems} pointing="top right" />
        ) : null,
      }}
    >
      <AppLoader active={isLoading || isFetching}>
        {!isError && (
          <AppFlexContainer
            flexFlow="column"
            justifyContent="space-evenly"
            alignItems="center"
            columnGap="50px"
          >
            <AppFlexItem>
              <AppFlexContainer justifyContent="space-between" columnGap="150px">
                <AppFlexItem>
                  <Badge data={profilePageData?.data} />
                </AppFlexItem>
                <AppFlexItem flexGrow={1}>
                  <UserAvatar
                    userId={profilePageData?.data?.user._id.toString()}
                    size="large"
                  />
                </AppFlexItem>
              </AppFlexContainer>
              <AppDivider border size="large" />
            </AppFlexItem>
            <AppFlexItem flexGrow={1}>
              <Stats data={profilePageData?.data} />
              {displayGoToQuestionsButton ? (
                <>
                  <AppDivider size="small" />
                  <AppButton
                    variant="success"
                    text={t('profilePage.buttons.goToQuestions')}
                    onClick={onUserQuestionsClick}
                    position="center"
                  />
                </>
              ) : null}
            </AppFlexItem>
          </AppFlexContainer>
        )}
      </AppLoader>
      <AppDivider size="large" />
      {isSuccess && <ActivityList />}
    </AppSegment>
  )
}

export default ProfilePage
