import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Header, Segment } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { State } from 'client/utils'
import { UserAvatar } from 'client/components'
import { useStoreData } from 'client/hooks'

type Props = {
  activePage: number
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

const ListItem = (props: Props) => {
  const { item, onItemClick } = props

  const [isTextHovered, setIsTextHovered] = useState<boolean>(false)

  const { user } = useSelector((state: State) => state.api)
  const { isLoggedIn } = useStoreData()

  const isTerminated = isLoggedIn(user) && item.terminatedAt

  return (
    <Segment basic style={{ height: '100%', padding: '10px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          border: '1px solid lightgray',
          borderRadius: '25px',
          padding: '10px',
          backgroundColor: isTextHovered ? 'lightyellow' : 'white',
          cursor: 'pointer',
        }}
        onMouseEnter={() => {
          setIsTextHovered(true)
        }}
        onMouseLeave={() => {
          setIsTextHovered(false)
        }}
        onClick={onItemClick}
      >
        <div style={{ marginRight: '15px' }}>
          <UserAvatar customUserId={item.creatorId.toString()} size="S" />
        </div>
        <div style={{ flex: 1 }}>
          <Header
            as="h4"
            style={{
              margin: 0,
              fontStyle: 'italic',
              textDecoration: isTerminated ? 'line-through' : 'initial',
            }}
            color={isTerminated ? 'black' : 'black'}
            content={<>{item.text}</>}
          />
        </div>
      </div>
    </Segment>
  )
}

export default ListItem
