import { useState } from 'react'
import { Header, Segment } from 'semantic-ui-react'

import { IQuestion, AccountStatus } from 'atw-shared/utils'
import { UserAvatar } from 'client/components'
import { useSelector } from 'react-redux'
import { State } from 'client/utils'

type Props = {
  activePage: number
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

const ListItem = (props: Props) => {
  const { item, onItemClick, onAvatarClick } = props

  const { accountStatus } = useSelector((state: State) => state.app)

  const [isTextHovered, setIsTextHovered] = useState<boolean>(false)

  return (
    <Segment basic style={{ height: '100%' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div style={{ marginRight: '15px' }}>
          <UserAvatar
            customUserId={item.creatorId.toString()}
            size="S"
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
        <div
          style={{
            cursor: 'pointer',
            flex: 1,
          }}
        >
          <Header
            as="h4"
            style={{
              margin: 0,
              fontStyle: 'italic',
              backgroundColor: isTextHovered ? 'lightyellow' : 'initial',
            }}
            content={item.text}
            onMouseEnter={() => {
              setIsTextHovered(true)
            }}
            onMouseLeave={() => {
              setIsTextHovered(false)
            }}
            onClick={onItemClick}
          />
        </div>
      </div>
    </Segment>
  )
}

export default ListItem
