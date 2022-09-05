import { Popup, Placeholder, Divider, Header } from 'semantic-ui-react'
import { useGetTopUsers } from 'client/api'

import { UserAvatar } from 'client/components'
import { usePage } from 'client/hooks'
import { isLoggedIn } from 'client/hooks/useStoreData'

type Props = {
  title?: string
}

const UsersList = ({ title = '' }: Props) => {
  const { navigateTo } = usePage()
  const { data, isLoading, isFetching } = useGetTopUsers()

  const loggedIn = isLoggedIn()

  return (
    <>
      <div style={{ height: 15 }}>
        {(isLoading || isFetching) && (
          <Placeholder fluid>
            <Placeholder.Line />
          </Placeholder>
        )}
      </div>
      {title && (
        <Header as="h4" color="blue">
          {title}
        </Header>
      )}
      <Divider hidden />
      <div style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'center' }}>
        {data?.data.map(user => {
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
        })}
      </div>
    </>
  )
}

export default UsersList
