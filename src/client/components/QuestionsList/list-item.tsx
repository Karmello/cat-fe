import { useSelector } from 'react-redux'
import { Header, Segment } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { State } from 'client/utils'
import { UserAvatar } from 'client/components'
import { useStoreData } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list-item.module.scss'

type Props = {
  activePage: number
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

const ListItem = (props: Props) => {
  const { item, onItemClick } = props

  const { user } = useSelector((state: State) => state.api)
  const { isLoggedIn } = useStoreData()

  const isTerminated = isLoggedIn(user) && item.terminatedAt

  return (
    <Segment basic className={styles.listItemContainer}>
      <div className={styles.listItem} onClick={onItemClick}>
        <div className={styles.avatarContainer}>
          <UserAvatar customUserId={item.creatorId.toString()} size="S" />
        </div>
        <div className={styles.textContainer}>
          <Header
            className={globalStyles.text}
            style={{
              textDecoration: isTerminated ? 'line-through' : 'initial',
              margin: 0,
            }}
            as="h4"
            content={item.text}
          />
        </div>
      </div>
    </Segment>
  )
}

export default ListItem
