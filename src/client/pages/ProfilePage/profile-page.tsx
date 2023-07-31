import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Grid } from 'semantic-ui-react'
import qs from 'qs'

import { PageKey, State } from 'client/utils'
import { UserAvatar, SectionContainer } from 'client/components'
import { useGetUser } from 'client/api'
import { useUrlManager, useAvatarBlobs, usePage } from 'client/hooks'

import Badge from './Badge/badge'

import styles from './profile-page.module.scss'

const ProfilePage = () => {
  const { getUserAvatarUrl } = useUrlManager()
  const { remove } = useAvatarBlobs()
  const { navigateTo } = usePage()

  const user = useSelector((state: State) => state.api.user)
  const { AWS_BUCKET_URL } = useSelector((state: State) => state.environment)

  const { pathname, search } = useLocation()

  const {
    data: profilePageData,
    refetch,
    isFetching,
    isSuccess,
    isError,
  } = useGetUser({
    onError: () => {
      navigateTo({ path: '/profile?_id=' + user._id.toString() })
    },
  })

  useEffect(() => {
    if (pathname === '/profile') {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        remove(getUserAvatarUrl(_id.toString(), AWS_BUCKET_URL))
      }
      refetch()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, search])

  if (!user) return null

  return (
    <SectionContainer name={PageKey.ProfilePage}>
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
                  customUserId={profilePageData.data?.user._id.toString()}
                  size="L"
                />
              )}
            </div>
          </Grid.Column>
        </Grid>
      )}
    </SectionContainer>
  )
}

export default ProfilePage
