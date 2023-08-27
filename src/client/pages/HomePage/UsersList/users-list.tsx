import { useTranslation } from 'react-i18next'

import { IUser } from 'atw-shared/utils'
import { useGetTopUsers } from 'client/api'
import { UserAvatar } from 'client/components'
import { List } from 'client/ui-building-blocks'
import { formatUsername } from 'client/helpers'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'

import styles from './users-list.module.scss'

const UsersList = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()

  const { authUser } = useAppContext()
  const { showQuestionModal } = useModalDialogContext()
  const { data, isLoading, isFetching } = useGetTopUsers(showQuestionModal)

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
      <div key={_id} className={styles.item}>
        <UserAvatar
          userId={_id}
          size="M"
          popupContent={formatUsername(user.username)}
          onClick={authUser ? onAvatarClick : undefined}
        />
      </div>
    )
  }

  return (
    <List
      data={data}
      renderItem={renderItem}
      title={t('homePage.topUsers.header')}
      isLoading={isLoading || isFetching}
      isFetching={isFetching}
      readItemsMaxCount={10}
    />
  )
}

export default UsersList
