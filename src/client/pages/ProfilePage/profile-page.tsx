import { useCallback, useLayoutEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import { ScrollTopButton } from '@karmello/wa-bb'

import {
  ContextMenu,
  Section,
  Loader,
  FlexContainer,
  FlexItem,
  Divider,
  Avatar,
} from '@karmello/ui-bb'

import { removeBlob, getUserAvatarUrl, displaySnackBar } from 'client/services'
import { GenericError } from 'client/components'
import { useGetUser } from 'client/api'
import { usePage, useAppContext, useEnvContext, usePageStateContext } from 'client/hooks'

import { Badge } from './Badge'
import { Stats } from './Stats'
import { ResultsByCategory } from './ResultsByCategory'

export const ProfilePage = () => {
  const { t } = useTranslation('cat')
  const { pathname, search } = useLocation()

  const { navigateTo } = usePage()
  const { awsBucketUrl } = useEnvContext()
  const { authUser } = useAppContext()
  const { setSettingsPageState } = usePageStateContext()

  const { data: profilePageData, refetch, isError, isLoading, isFetching } = useGetUser()

  useLayoutEffect(() => {
    if (pathname === '/profile') {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        removeBlob(getUserAvatarUrl(awsBucketUrl, _id.toString()))
      }
      refetch().then(res => {
        if (res.isError && res.error?.msg) {
          displaySnackBar(res.error.msg)
        }
      })
    }
  }, [search])

  const CONTEXT_MENU_OPTIONS = useMemo(() => {
    const options = []
    if (authUser.config.confirmed) {
      options.push({
        value: 'avatar_update',
        text: t('profilePage.contextMenu.changeAvatar'),
      })
    }
    options.push({
      value: 'user_details_update',
      text: t('profilePage.contextMenu.updatePersonalDetails'),
    })
    return options
  }, [])

  const handleContextMenuClick = useCallback((value: string) => {
    if (value === 'avatar_update') {
      setSettingsPageState({ tabNo: 4 })
      navigateTo({ path: '/settings' })
    } else if (value === 'user_details_update') {
      setSettingsPageState({ tabNo: 2 })
      navigateTo({ path: '/settings' })
    }
  }, [])

  const isProfileUserAuthUser =
    authUser._id.toString() === profilePageData?.data.user._id.toString()

  if (isError) {
    return <GenericError />
  }

  return (
    <Loader active={isLoading || isFetching} verticallyCentered>
      <Section
        title={t('profilePage.header')}
        iconName="user"
        scrollIntoView
        RightSlot={
          isProfileUserAuthUser ? (
            <ContextMenu
              options={CONTEXT_MENU_OPTIONS}
              onChange={handleContextMenuClick}
              width="115px"
              placeholder={t('profilePage.contextMenu.placeholder')}
            />
          ) : null
        }
        style={{ maxWidth: '900px', margin: '0 auto' }}
      >
        <Divider size="xs" />
        <Badge data={profilePageData?.data} />
        <Divider size="s" />
        <FlexContainer
          vGapSize="m"
          hGapSize="s"
          style={{ justifyContent: 'space-around', alignItems: 'center' }}
        >
          <FlexItem>
            <Avatar
              size="xl"
              src={getUserAvatarUrl(
                awsBucketUrl,
                profilePageData?.data?.user._id.toString()
              )}
            />
          </FlexItem>
          <FlexItem>
            <Stats data={profilePageData} isProfileUserAuthUser={isProfileUserAuthUser} />
          </FlexItem>
        </FlexContainer>
        <Divider size="xl" />
        <ResultsByCategory getUserData={profilePageData} />
        <FlexContainer style={{ justifyContent: 'center' }}>
          <ScrollTopButton />
        </FlexContainer>
      </Section>
    </Loader>
  )
}
