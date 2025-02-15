import { useTranslation } from 'react-i18next'

import {
  AppDivider,
  AppFlexContainer,
  AppFlexItem,
  AppList,
} from 'client/ui-building-blocks'

import { useGetTopUsers } from 'client/api'
import { UserAvatar } from 'client/components'
import { useAppContext } from 'client/hooks'

type TRenderItemArgs = {
  _id: string
  username: string
  answeredCount: number
  answeredCorrectCount: number
}

const UsersList = () => {
  const { t } = useTranslation()

  const { authUser } = useAppContext()
  const { data, isLoading, isFetching } = useGetTopUsers('HOME')

  const renderItem = ({ _id, username, answeredCorrectCount }: TRenderItemArgs) => {
    return (
      <AppFlexItem key={_id}>
        <UserAvatar
          userId={_id}
          popupContent={`${username} (${answeredCorrectCount})`}
          profileLink={authUser ? 'NAVIGATE' : undefined}
          rounded
        />
      </AppFlexItem>
    )
  }

  if (data?.data.length <= 1) {
    return null
  }

  return (
    <>
      <AppDivider size="large" />
      <AppList
        data={{ count: data?.data.length || 0, data: data?.data || [] }}
        title={t('homePage.topUsers.header')}
        isLoading={isLoading || isFetching}
        isFetching={isFetching}
      >
        <AppFlexContainer justifyContent="center" rowGap="15px" columnGap="15px">
          {data?.data
            .filter(item => item.answeredCorrectCount)
            ?.sort((a, b) => b.answeredCorrectCount - a.answeredCorrectCount)
            .map(renderItem)}
        </AppFlexContainer>
      </AppList>
    </>
  )
}

export default UsersList
