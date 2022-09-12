import { Popup } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { IUser } from 'atw-shared/utils'
import { useGetTopUsers } from 'client/api'
import { List, UserAvatar } from 'client/components'
import { usePage, useStoreData } from 'client/hooks'

const UsersList = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()
  const { isLoggedIn } = useStoreData()
  const { data, isLoading, isFetching } = useGetTopUsers()

  const loggedIn = isLoggedIn()

  const mapCallback = (user: IUser) => {
    const _id = user._id.toString()

    const onAvatarClick = () => {
      navigateTo({
        path: '/profile',
        query: { _id },
        blockIfReqOn: true,
      })
    }

    return (
      <Popup
        key={_id}
        content={user.username}
        position="top center"
        mouseEnterDelay={0}
        mouseLeaveDelay={0}
        trigger={
          <div style={{ margin: 10 }}>
            <UserAvatar
              key={_id}
              customUserId={_id}
              size="M"
              onClick={loggedIn ? onAvatarClick : undefined}
            />
          </div>
        }
        inverted
      />
    )
  }

  return (
    <List
      isLoading={isLoading || isFetching}
      data={data?.data}
      title={t('homePage.topUsers.header')}
      mapCallback={mapCallback}
    />
  )
}

export default UsersList
