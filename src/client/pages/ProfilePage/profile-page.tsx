import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Grid } from 'semantic-ui-react'
import qs from 'qs'

import { PageKey } from 'client/utils'
import { UserAvatar, SectionContainer } from 'client/components'
import { useGetUser } from 'client/api'
import { useStoreData, usePage, useUrlManager, useAvatarBlobs } from 'client/hooks'

import Badge from './badge'

const ProfilePage = () => {
  const { navigateTo } = usePage()
  const { getUserAvatarUrl } = useUrlManager()
  const { remove } = useAvatarBlobs()

  const {
    api: { user },
  } = useStoreData()

  const dispatch = useDispatch()
  const { pathname, search } = useLocation()
  const { data, refetch, isFetching, isSuccess, isError } = useGetUser()

  useEffect(() => {
    if (pathname === '/profile') {
      const { _id } = qs.parse(search.substring(1))
      if (!_id) {
        navigateTo('/home')
      } else {
        remove(getUserAvatarUrl(_id.toString()))
        refetch()
      }
    }
  }, [dispatch, pathname, search])

  if (!user) return null

  return (
    <SectionContainer name={PageKey.ProfilePage}>
      {!isError && (
        <Grid columns={2} stackable>
          <Grid.Column width={6}>
            {!isFetching && data && (
              <UserAvatar customUserId={data && data.user._id.toString()} size="L" />
            )}
          </Grid.Column>
          <Grid.Column width={10}>
            <div style={{ maxWidth: '400px', margin: '0 auto' }}>
              <Badge data={data} isLoading={isFetching || (!isSuccess && !isError)} />
            </div>
          </Grid.Column>
        </Grid>
      )}
    </SectionContainer>
  )
}

export default ProfilePage
