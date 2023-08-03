import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'

import { IUser } from 'atw-shared/utils'
import { State } from 'client/utils'
import { useGetTopUsers } from 'client/api'
import { List, UserAvatar } from 'client/components'
import { usePage, useStoreData } from 'client/hooks'
import { formatUsername } from 'client/helpers'

const UsersList = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()
  const { isLoggedIn } = useStoreData()
  const { user } = useSelector((state: State) => state.api)
  const { data, isLoading, isFetching } = useGetTopUsers()

  const loggedIn = isLoggedIn(user)

  const renderItem = (user: IUser) => {
    const _id = user._id.toString()

    const onAvatarClick = () => {
      navigateTo({
        path: '/profile',
        query: { _id },
        blockIfReqOn: true,
      })
    }

    return (
      <div key={_id} style={{ margin: 10 }}>
        <UserAvatar
          userId={_id}
          size="M"
          popupContent={formatUsername(user.username)}
          onClick={loggedIn ? onAvatarClick : undefined}
        />
      </div>
    )
  }

  return (
    <List
      data={data?.data}
      renderItem={renderItem}
      title={t('homePage.topUsers.header')}
      isLoading={isLoading || isFetching}
    />
  )
}

export default UsersList
