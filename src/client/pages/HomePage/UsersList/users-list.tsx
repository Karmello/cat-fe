import { useTranslation } from 'react-i18next'

import { useGetTopUsers } from 'client/api'
import { UserAvatar } from 'client/components'
import { useAppContext, usePage } from 'client/hooks'

import {
  AppDivider,
  AppFlexContainer,
  AppFlexItem,
  AppList,
} from 'client/ui-building-blocks'

const UsersList = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()

  const { authUser } = useAppContext()
  const { data, isLoading, isFetching } = useGetTopUsers()

  const renderItem = ({
    _id,
    username,
    score,
  }: {
    _id: string
    username: string
    score: number
  }) => {
    const onAvatarClick = () => {
      navigateTo({
        path: '/profile',
        query: { _id },
      })
    }

    return (
      <AppFlexItem key={_id}>
        <UserAvatar
          userId={_id}
          popupContent={`${username} (${score})`}
          onClick={authUser ? onAvatarClick : undefined}
          rounded
        />
      </AppFlexItem>
    )
  }

  if (data?.count <= 1) {
    return null
  }

  return (
    <>
      <AppDivider size="large" />
      <AppList
        data={data}
        title={t('homePage.topUsers.header')}
        isLoading={isLoading || isFetching}
        isFetching={isFetching}
      >
        <AppFlexContainer justifyContent="center" rowGap="15px" columnGap="15px">
          {data?.data?.map(renderItem)}
        </AppFlexContainer>
      </AppList>
    </>
  )
}

export default UsersList
