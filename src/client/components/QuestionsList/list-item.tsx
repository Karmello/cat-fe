import { useState } from 'react'
import { Header, Icon, Segment } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'
import { UserAvatar } from 'client/components'

type Props = {
  activePage: number
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

const ListItem = (props: Props) => {
  const { item, onItemClick } = props

  const [isTextHovered, setIsTextHovered] = useState<boolean>(false)

  return (
    <Segment basic style={{ height: '100%', padding: '10px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          border: '1px solid lightgray',
          borderRadius: '10px',
          padding: '10px',
          backgroundColor: isTextHovered ? 'lightyellow' : 'initial',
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
            }}
            content={<>{item.text}</>}
          />
          {item.isTerminated && (
            <div style={{ marginTop: '5px' }}>
              <Icon {...APP_ICONS.terminate} size="large" />
            </div>
          )}
        </div>
      </div>
    </Segment>
  )
}

export default ListItem
