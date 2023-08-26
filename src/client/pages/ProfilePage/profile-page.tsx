import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Grid, Segment } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import { PageKey } from 'client/utils'
import { UserAvatar, SectionContainer } from 'client/components'
import { useGetUser } from 'client/api'
import { usePage, useAppContext, useEnvContext } from 'client/hooks'
import { removeBlob, getUserAvatarUrl, displaySnackBar } from 'client/services'

import Badge from './Badge/badge'

import styles from './profile-page.module.scss'
import ActivityList from './ActivityList/activity-list'

const ProfilePage = () => {
  const { t } = useTranslation()
  const { pathname, search } = useLocation()
  const { navigateTo } = usePage()
  const { awsBucketUrl } = useEnvContext()

  const { setSettingsPageState, authUser } = useAppContext()

  const { data: profilePageData, refetch, isFetching, isSuccess, isError } = useGetUser()

  const isProfileUserAuthUser =
    authUser._id.toString() === profilePageData?.data.user._id.toString()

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
        navigateTo({ path: '/settings', blockIfReqOn: true })
      },
    })
  }

  contextMenuItems.push({
    label: t('profilePage.contextMenu.updatePersonalDetails'),
    onClick: () => {
      setSettingsPageState({ tabNo: 2 })
      navigateTo({ path: '/settings', blockIfReqOn: true })
    },
  })

  return (
    <div className={styles.container}>
      <SectionContainer
        name={PageKey.ProfilePage}
        contextMenuItems={isProfileUserAuthUser ? contextMenuItems : undefined}
      >
        {!isError && (
          <Grid columns={2} stackable>
            <Grid.Column width={10}>
              <div className={styles.badgeContainer}>
                <Badge
                  data={profilePageData?.data}
                  isLoading={isFetching || (!isSuccess && !isError)}
                />
              </div>
            </Grid.Column>
            <Grid.Column width={6} verticalAlign="middle">
              <div className={styles.avatarContainer}>
                {!isFetching && profilePageData && (
                  <UserAvatar
                    userId={profilePageData.data?.user._id.toString()}
                    size="L"
                  />
                )}
              </div>
            </Grid.Column>
          </Grid>
        )}
        {isProfileUserAuthUser && (
          <>
            <Segment basic>
              <ActivityList />
            </Segment>
          </>
        )}
      </SectionContainer>
    </div>
  )
}

export default ProfilePage
