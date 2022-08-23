import { Header, Segment } from 'semantic-ui-react'

import { IQuestion, AccountStatus } from 'atw-shared/utils'
import { UserAvatar } from 'client/components'
import { useStoreData } from 'client/hooks'

type Props = {
  index: number
  activePage: number
  animationDelay: number
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

const ListItem = (props: Props) => {
  const { item, onItemClick, onAvatarClick } = props

  const {
    app: { currentAccountStatus },
  } = useStoreData()

  return (
    <Segment basic style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ paddingRight: '15px' }}>
          <UserAvatar
            customUserId={item.creatorId.toString()}
            size="S"
            onClick={
              currentAccountStatus !== AccountStatus.UNKNOWN ? onAvatarClick : onItemClick
            }
          />
        </div>
        <div style={{ flex: 1 }}>
          <Header
            as="h4"
            style={{ margin: 0, fontStyle: 'italic' }}
            content={item.text}
          />
        </div>
      </div>
    </Segment>
  )
}

export default ListItem
