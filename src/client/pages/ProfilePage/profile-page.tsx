import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Grid } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import { PageKey, State } from 'client/utils'
import { UserAvatar, SectionContainer } from 'client/components'
import { useGetUser } from 'client/api'
import { removeBlob, getUserAvatarUrl, displaySnackBar } from 'client/services'
import { setPageState } from 'client/store/actions'
import { usePage } from 'client/hooks'

import Badge from './Badge/badge'

import styles from './profile-page.module.scss'

const ProfilePage = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { pathname, search } = useLocation()
  const { navigateTo } = usePage()

  const authUser = useSelector((state: State) => state.api.user)
  const { AWS_BUCKET_URL } = useSelector((state: State) => state.environment)

  const { data: profilePageData, refetch, isFetching, isSuccess, isError } = useGetUser()

  useEffect(() => {
    if (pathname === '/profile') {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        removeBlob(getUserAvatarUrl(_id.toString(), AWS_BUCKET_URL))
      }
      refetch().then(res => {
        if (res.isError && res.error?.msg) {
          displaySnackBar(res.error.msg)
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, search])

  if (!authUser) return null

  const contextMenuItems = []

  if (authUser.config.confirmed) {
    contextMenuItems.push({
      label: t('profilePage.contextMenu.changeAvatar'),
      onClick: () => {
        dispatch(setPageState(PageKey.SettingsPage, { tabNo: 4 }))
        navigateTo({ path: '/settings', blockIfReqOn: true })
      },
    })
  }

  contextMenuItems.push({
    label: t('profilePage.contextMenu.updatePersonalDetails'),
    onClick: () => {
      dispatch(setPageState(PageKey.SettingsPage, { tabNo: 2 }))
      navigateTo({ path: '/settings', blockIfReqOn: true })
    },
  })

  const isProfileUserAuthUser =
    authUser._id.toString() === profilePageData?.data.user._id.toString()

  return (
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
                <UserAvatar userId={profilePageData.data?.user._id.toString()} size="L" />
              )}
            </div>
          </Grid.Column>
        </Grid>
      )}
    </SectionContainer>
  )
}

export default ProfilePage
